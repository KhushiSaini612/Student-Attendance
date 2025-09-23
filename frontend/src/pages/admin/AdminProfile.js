// import React, { useState } from 'react';
// import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material'
// import { useDispatch, useSelector } from 'react-redux';
// import { deleteUser, updateUser } from '../../redux/userRelated/userHandle';
// import { useNavigate } from 'react-router-dom'
// import { authLogout } from '../../redux/userRelated/userSlice';
// import { Button, Collapse } from '@mui/material';

import { useSelector } from 'react-redux';
import '../admincss/AdminProfile.css'
const AdminProfile = () => {
    // const [showTab, setShowTab] = useState(false);
    // const buttonText = showTab ? 'Cancel' : 'Edit profile';

    // const navigate = useNavigate()
    // const dispatch = useDispatch();
        const { currentUser } = useSelector((state) => state.user);
    // const { currentUser, response, error } = useSelector((state) => state.user);
    // const address = "Admin"

    // if (response) { console.log(response) }
    // else if (error) { console.log(error) }

    // const [name, setName] = useState(currentUser.name);
    // const [email, setEmail] = useState(currentUser.email);
    // const [password, setPassword] = useState("");
    // const [schoolName, setSchoolName] = useState(currentUser.schoolName);

    // const fields = password === "" ? { name, email, schoolName } : { name, email, password, schoolName }

    // const submitHandler = (event) => {
    //     event.preventDefault()
    //     dispatch(updateUser(fields, currentUser._id, address))
    // }

    // const deleteHandler = () => {
    //     try {
    //         dispatch(deleteUser(currentUser._id, "Students"));
    //         dispatch(deleteUser(currentUser._id, address));
    //         dispatch(authLogout());
    //         navigate('/');
    //     } catch (error) {
    //         console.error(error);
    //     }
    // }

    return (
  <div className="admin-page">
    <div className="admin-card">
      <div className="profile-wrap">
        <div className="profile-pic" aria-hidden="true">
          {/* Default user icon (SVG) */}
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="12" cy="8.5" r="3.2" fill="#e6e9ff"/>
            <path d="M4 20c0-3.2 3.6-5.6 8-5.6s8 2.4 8 5.6" fill="#eef0ff"/>
          </svg>
        </div>
      </div>

      <div className="admin-head">
        <div className="admin-name">{currentUser?.name || "Admin User"}</div>
        <div className="admin-role">Administrator</div>
      </div>

      <div className="admin-info">
        <div className="info-row">
          <div className="label">Email</div>
          <div className="value">{currentUser?.email || "—"}</div>
        </div>

        <div className="info-row">
          <div className="label">School</div>
          <div className="value">{currentUser?.schoolName || "—"}</div>
        </div>

        {/* <div className="info-row">
          <div className="label">User ID</div>
          <div className="value">{currentUser?._id ? currentUser._id.slice(0,8) + "…" : "—"}</div>
        </div> */}


        {/* If you re-enable actions/buttons later */}
        {/* <div className="admin-actions">
          <button className="btn btn-primary">Edit Profile</button>
          <button className="btn btn-danger">Delete</button>
        </div> */}
      </div>
    </div>
  </div>
)
}


export default AdminProfile

// const styles = {
//     attendanceButton: {
//         backgroundColor: "#270843",
//         "&:hover": {
//             backgroundColor: "#3f1068",
//         }
//     }
// }