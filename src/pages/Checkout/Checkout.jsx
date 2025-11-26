import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  setContact,
  checkUserExists,
  sendOtp,
  verifyOtp,
  createUser,
  getUserDetails,
  selectUser,
  selectUserExists,
  selectOtpSent,
  selectOtpVerified,
  selectUserLoading,
  selectUserError,
} from "../../redux/slices/userSlice";

import {
  setPincode,
  fetchAddressByPincode,
  selectAddress,
} from "../../redux/slices/addressSlice";

import { selectCartItems } from "../../redux/slices/cartSlice";

import styles from "./Checkout.module.css";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // SAFE USER OBJECT (no null errors)
  const user = useSelector(selectUser) || { contact: "" };

  const exists = useSelector(selectUserExists);
  const otpSent = useSelector(selectOtpSent);
  const otpVerified = useSelector(selectOtpVerified);
  const loading = useSelector(selectUserLoading);
  const error = useSelector(selectUserError);

  const address = useSelector(selectAddress);
  const cartItems = useSelector(selectCartItems);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.discountedPrice,
    0
  );

  // Step 1 — Check mobile in database
  const handleMobileSubmit = () => {
    if (!user.contact || user.contact.length !== 10) return;
    dispatch(checkUserExists(user.contact));
  };

  // Step 2 — Send OTP
  const handleSendOtp = () => {
    dispatch(sendOtp(user.contact));
  };

  // Step 3 — Verify OTP
  const handleVerifyOtp = () => {
    dispatch(verifyOtp({ contact: user.contact, otp }));
  };

  // Step 4 — Create new user
  const handleCreateUser = () => {
    dispatch(createUser({ name, email, contact: user.contact }));
  };

  // When OTP verified for existing user → Fetch full details
  useEffect(() => {
    if (otpVerified && exists === true && user.userId) {
      dispatch(getUserDetails(user.userId));
    }
  }, [otpVerified, exists]);

  // Pincode change
  const handlePincodeChange = (e) => {
    const pin = e.target.value;
    dispatch(setPincode(pin));

    if (pin.length === 6) {
      dispatch(fetchAddressByPincode(pin));
    }
  };

  return (
    <div className={styles.checkout}>
      <h2 className={styles.heading}>Checkout</h2>

      {/* MOBILE SECTION */}
      <div className={styles.section}>
        <h3>Mobile Verification</h3>

        <input
          type="number"
          className={styles.input}
          placeholder="Enter mobile number"
          value={user.contact}
          onChange={(e) => dispatch(setContact(e.target.value))}
        />

        {!exists && exists !== null && (
          <p className={styles.red}>User not found — please create new user.</p>
        )}

        {!otpSent && (
          <button
            className={styles.btn}
            onClick={exists === null ? handleMobileSubmit : handleSendOtp}
            disabled={loading}
          >
            {exists === null ? "Check User" : "Send OTP"}
          </button>
        )}

        {otpSent && !otpVerified && (
          <>
            <input
              type="number"
              className={styles.input}
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button className={styles.btn} onClick={handleVerifyOtp}>
              Verify OTP
            </button>
          </>
        )}

        {otpVerified && (
          <p className={styles.green}>OTP Verified Successfully! 🎉</p>
        )}
      </div>

      {/* NEW USER DETAILS */}
      {!loading && otpVerified && exists === false && (
        <div className={styles.section}>
          <h3>User Details</h3>

          <input
            className={styles.input}
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className={styles.input}
            placeholder="Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button className={styles.btn} onClick={handleCreateUser}>
            Create User
          </button>
        </div>
      )}

      {/* ADDRESS SECTION */}
      {otpVerified && (
        <div className={styles.section}>
          <h3>Address</h3>

          <input
            className={styles.input}
            placeholder="Pincode"
            value={address.pincode}
            onChange={handlePincodeChange}
          />

          <input
            className={styles.input}
            value={address.city}
            placeholder="City"
            readOnly
          />

          <input
            className={styles.input}
            value={address.district}
            placeholder="District"
            readOnly
          />

          <input
            className={styles.input}
            value={address.state}
            placeholder="State"
            readOnly
          />
        </div>
      )}

      {/* PAYMENT & SUMMARY SECTION */}
      <div className={styles.section}>
        <h3>Booking Summary</h3>

        {cartItems.map((item) => (
          <p key={item.id}>
            {item.title} — ₹{item.discountedPrice}
          </p>
        ))}

        <h3>Total: ₹{totalPrice}</h3>

        <h3>Select Payment Method</h3>

        <button
          className={styles.btn}
          onClick={() =>
            navigate("/success", {
              state: {
                orderId: Math.floor(Math.random() * 900000 + 100000),
                totalPrice,
                items: cartItems,
                paymentMode: "UPI",
              },
            })
          }
        >
          Pay with UPI
        </button>

        <button
          className={styles.btn}
          onClick={() =>
            navigate("/success", {
              state: {
                orderId: Math.floor(Math.random() * 900000 + 100000),
                totalPrice,
                items: cartItems,
                paymentMode: "Card",
              },
            })
          }
        >
          Pay with Card
        </button>

        <button
          className={styles.btn}
          onClick={() =>
            navigate("/success", {
              state: {
                orderId: Math.floor(Math.random() * 900000 + 100000),
                totalPrice,
                items: cartItems,
                paymentMode: "Netbanking",
              },
            })
          }
        >
          Net Banking
        </button>
      </div>
    </div>
  );
}