import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import { BottomNavigation, BottomNavigationAction, Container, Paper, Table, TableBody, TableHead, Typography } from '@mui/material';
import CustomBarChart from '../../components/CustomBarChart'
import TableChartIcon from '@mui/icons-material/TableChart';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import { StyledTableCell, StyledTableRow } from '../../components/styles';

const StudentSubjects = () => {
    const dispatch = useDispatch();
    const { subjectsList, sclassDetails } = useSelector((state) => state.sclass);
    const { userDetails, currentUser, loading } = useSelector((state) => state.user);
    const { teachersList } = useSelector((state) => state.teacher); // assume you have teachersList in redux

    const [subjectMarks, setSubjectMarks] = useState([]);
    const [selectedSection, setSelectedSection] = useState('table');

    useEffect(() => {
        if (currentUser) {
            dispatch(getUserDetails(currentUser._id, "Student"));
            dispatch(getSubjectList(currentUser.sclassName._id, "ClassSubjects"));
            // Dispatch to get all teachers for this class
            dispatch({ type: 'GET_TEACHERS_FOR_CLASS', payload: currentUser.sclassName._id })
        }
    }, [currentUser, dispatch]);

    useEffect(() => {
        if (userDetails) setSubjectMarks(userDetails.examResult || []);
    }, [userDetails]);

    const getTeacherNameForSubject = (subjectId) => {
    if (!teachersList || teachersList.length === 0) return "Not Assigned";

    const teacher = teachersList.find(t => 
        t.teachSclass._id.toString() === currentUser.sclassName._id.toString() &&
        t.teachSubject._id.toString() === subjectId.toString()
    );

    return teacher ? teacher.name : "Not Assigned";
}


    const renderClassDetailsSection = () => {
        return (
            <Container sx={{ mt: 4 }}>
                <Typography variant="h5" align="center" gutterBottom sx={{ fontWeight: 'bold' }}>
                    You are currently in Class {sclassDetails?.sclassName || ""}
                </Typography>
                <Table sx={{ mt: 3, border: "1px solid #ddd" }}>
                    <TableHead>
                        <StyledTableRow>
                            <StyledTableCell align="center" sx={{ fontWeight: 'bold' }}>Subject Code</StyledTableCell>
                            <StyledTableCell align="center" sx={{ fontWeight: 'bold' }}>Subject Name</StyledTableCell>
                            <StyledTableCell align="center" sx={{ fontWeight: 'bold' }}>Subject Teacher</StyledTableCell>
                        </StyledTableRow>
                    </TableHead>
                    <TableBody>
                        {subjectsList && subjectsList.length > 0 ? (
                            subjectsList.map((subject, index) => (
                                <StyledTableRow key={index}>
                                    <StyledTableCell align="center">{subject.subCode || ""}</StyledTableCell>
                                    <StyledTableCell align="center">{subject.subName || ""}</StyledTableCell>
                                    <StyledTableCell align="center">
                                        {getTeacherNameForSubject(subject._id)}
                                    </StyledTableCell>
                                </StyledTableRow>
                            ))
                        ) : (
                            <StyledTableRow>
                                <StyledTableCell align="center" colSpan={3}>No subjects available</StyledTableCell>
                            </StyledTableRow>
                        )}
                    </TableBody>
                </Table>
            </Container>
        );
    };

    return (
        <>
            {loading ? <div>Loading...</div> :
            <div>
                {subjectMarks && subjectMarks.length > 0 ? (
                    <>
                        {selectedSection === 'table' && renderClassDetailsSection()}
                        {selectedSection === 'chart' && <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />}
                    </>
                ) : (
                    renderClassDetailsSection()
                )}
            </div>}
        </>
    )
}

export default StudentSubjects;
