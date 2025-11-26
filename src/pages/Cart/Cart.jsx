import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCartItems, removeFromCart } from "../../redux/slices/cartSlice";
import styles from "./Cart.module.css";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(selectCartItems);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.discountedPrice || item.price || 0), 0);

  return (
    <div className={styles.cart}>
      <h2 className={styles.heading}>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className={styles.empty}>Your cart is empty</p>
      ) : (
        <>
          <div className={styles.cartList}>
            {cartItems.map((item) => (
              <div className={styles.cartItem} key={item.id}>
                <img src={item.media || "https://via.placeholder.com/120"} alt={item.title} className={styles.image} />
                <div className={styles.info}>
                  <h3>{item.title}</h3>
                  <p className={styles.price}>₹{item.discountedPrice}</p>
                </div>
                <button className={styles.removeBtn} onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <p className={styles.totalText}>Total: <span>₹{totalPrice}</span></p>
            <button className={styles.checkoutBtn} onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}