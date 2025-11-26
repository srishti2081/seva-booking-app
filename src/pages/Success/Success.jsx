import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./Success.module.css";

export default function Success() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId, totalPrice, items } = location.state || {};

  return (
    <div className={styles.success}>
      <h2 className={styles.title}>🎉 Order Successful!</h2>

      {orderId ? (
        <div className={styles.box}>
          <p className={styles.orderId}>Booking ID: {orderId}</p>
          <p className={styles.amount}>Total Paid: ₹{totalPrice}</p>

          <h3 className={styles.subtitle}>Booked Sevas</h3>
          <ul>
            {items?.map((item) => <li key={item.id} className={styles.item}>{item.title} — ₹{item.discountedPrice || item.price}</li>)}
          </ul>
        </div>
      ) : (
        <p>No booking data found.</p>
      )}

      <button className={styles.btn} onClick={() => navigate("/")}>Go to Home</button>
    </div>
  );
}