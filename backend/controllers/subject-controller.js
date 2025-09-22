const Subject = require('../models/subjectSchema.js');
const Teacher = require('../models/teacherSchema.js');
const Student = require('../models/studentSchema.js');

const subjectCreate = async (req, res) => {
    try {
        const subjects = req.body.subjects.map((subject) => ({
            subName: subject.subName,
            subCode: subject.subCode,
            sessions: subject.sessions,
        }));

        // Check if any of the subCodes already exist
        for (let subject of subjects) {
            const existingSubjectBySubCode = await Subject.findOne({
                subCode: subject.subCode,
                school: req.body.adminID,
            });
            if (existingSubjectBySubCode) {
                res.send({ message: `Sorry, the subcode ${subject.subCode} already exists` });
                return;
            }
        }

        const newSubjects = subjects.map((subject) => ({
            ...subject,
            sclassName: req.body.sclassName,
            school: req.body.adminID,
        }));

        const result = await Subject.insertMany(newSubjects);
        res.send(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

const allSubjects = async (req, res) => {
    try {
        let subjects = await Subject.find({ school: req.params.id })
            .populate("sclassName", "sclassName")
        if (subjects.length > 0) {
            res.send(subjects)
        } else {
            res.send({ message: "No subjects found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

const classSubjects = async (req, res) => {
    try {
        let subjects = await Subject.find({ sclassName: req.params.id })
        if (subjects.length > 0) {
            res.send(subjects)
        } else {
            res.send({ message: "No subjects found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

const freeSubjectList = async (req, res) => {
    try {
        // Free subjects are those without a teacher assigned (missing or null)
        let subjects = await Subject.find({
            sclassName: req.params.id,
            $or: [
                { teacher: { $exists: false } },
                { teacher: null }
            ]
        });
        if (subjects.length > 0) {
            res.send(subjects);
        } else {
            res.send({ message: "No subjects found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

const getSubjectDetail = async (req, res) => {
    try {
        let subject = await Subject.findById(req.params.id);
        if (subject) {
            subject = await subject.populate("sclassName", "sclassName")
            subject = await subject.populate("teacher", "name")
            res.send(subject);
        }
        else {
            res.send({ message: "No subject found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
}

const deleteSubject = async (req, res) => {
    try {
        const deletedSubject = await Subject.findByIdAndDelete(req.params.id);

        if (!deletedSubject) {
            return res.send({ message: "No subject found" });
        }

        // Unset teachSubject in teachers who had this subject
        await Teacher.updateMany(
            { teachSubject: deletedSubject._id },
            { $unset: { teachSubject: 1 } }
        );

        // Remove the objects containing the deleted subject from students' examResult array
        await Student.updateMany(
            {},
            { $pull: { examResult: { subName: deletedSubject._id } } }
        );

        // Remove the objects containing the deleted subject from students' attendance array
        await Student.updateMany(
            {},
            { $pull: { attendance: { subName: deletedSubject._id } } }
        );

        res.send(deletedSubject);
    } catch (error) {
        res.status(500).json(error);
    }
};

const deleteSubjects = async (req, res) => {
    try {
        // Collect subject IDs then delete, to clean up teachers and students properly
        const subjects = await Subject.find({ school: req.params.id }, { _id: 1 });

        if (!subjects || subjects.length === 0) {
            return res.send({ message: "No subjects found to delete" });
        }

        const subjectIds = subjects.map(s => s._id);

        // Unset teachSubject in teachers who had any of these subjects
        await Teacher.updateMany(
            { teachSubject: { $in: subjectIds } },
            { $unset: { teachSubject: 1 } }
        );

        // Remove related examResult and attendance entries in students
        await Student.updateMany(
            {},
            { $pull: { examResult: { subName: { $in: subjectIds } }, attendance: { subName: { $in: subjectIds } } } }
        );

        const deletedSubjects = await Subject.deleteMany({ school: req.params.id });

        res.send(deletedSubjects);
    } catch (error) {
        res.status(500).json(error);
    }
};

const deleteSubjectsByClass = async (req, res) => {
    try {
        // Collect subject IDs then delete, to clean up teachers and students properly
        const subjects = await Subject.find({ sclassName: req.params.id }, { _id: 1 });

        if (!subjects || subjects.length === 0) {
            return res.send({ message: "No subjects found to delete" });
        }

        const subjectIds = subjects.map(s => s._id);

        // Unset teachSubject in teachers who had any of these subjects
        await Teacher.updateMany(
            { teachSubject: { $in: subjectIds } },
            { $unset: { teachSubject: 1 } }
        );

        // Remove related examResult and attendance entries in students
        await Student.updateMany(
            {},
            { $pull: { examResult: { subName: { $in: subjectIds } }, attendance: { subName: { $in: subjectIds } } } }
        );

        const deletedSubjects = await Subject.deleteMany({ sclassName: req.params.id });

        res.send(deletedSubjects);
    } catch (error) {
        res.status(500).json(error);
    }
};


module.exports = { subjectCreate, freeSubjectList, classSubjects, getSubjectDetail, deleteSubjectsByClass, deleteSubjects, deleteSubject, allSubjects };