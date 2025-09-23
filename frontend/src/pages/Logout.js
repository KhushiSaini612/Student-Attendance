import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { authLogout } from '../redux/userRelated/userSlice';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const Logout = () => {
  const currentUser = useSelector(state => state.user.currentUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const MySwal = withReactContent(Swal);

  useEffect(() => {
    // page open hote hi swal modal show karo
    MySwal.fire({
      title: `${currentUser?.name}, are you sure?`,
      text: "You will be logged out of your account.",
      // icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Log Out',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#e63946',  // red button
      cancelButtonColor: '#6c5ce7',   // purple button
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(authLogout());
        navigate('/');
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        navigate(-1); // cancel -> go back
      }
    });
  }, [MySwal, currentUser, dispatch, navigate]);

  // return null kyunki swal hi sab handle kar raha hai
  return null;
};

export default Logout;
