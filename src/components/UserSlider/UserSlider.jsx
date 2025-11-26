import React from 'react';
import styles from './UserSlider.module.css';
import { useDispatch } from 'react-redux';
import { logout } from '../../redux/slices/userSlice';

export default function UserSlider({ onClose }) {
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.slider}>
        <button className={styles.closeButton} onClick={onClose}>Close</button>
        <h2>User Details</h2>
        <p><strong>Name:</strong> Guest User</p>
        <p><strong>Phone:</strong> Not logged in</p>

        <h3>Latest 3 Orders</h3>
        <p>No orders found</p>

        <button className={styles.logoutButton} onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}