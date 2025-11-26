import React from "react";
import styles from "./SevaCard.module.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart, selectCartItems } from "../../redux/slices/cartSlice";

export default function SevaCard({ seva }) {
  const dispatch = useDispatch();

  // Get cart items to check if this seva is already added
  const cartItems = useSelector(selectCartItems);

  const isAdded = cartItems.some((item) => item.id === seva.id);

  return (
    <div className={styles.card}>
      <img
        src={seva.media || "https://via.placeholder.com/300"}
        alt={seva.title}
        className={styles.image}
      />

      <h3 className={styles.title}>{seva.title}</h3>

      <p className={styles.desc}>{seva.description}</p>

      <div className={styles.priceBox}>
        <span className={styles.discounted}>₹{seva.discountedPrice}</span>
        <span className={styles.market}>₹{seva.price}</span>
      </div>

      {/* ======== CONDITIONAL BUTTONS ========= */}
      {!isAdded ? (
        <button
          className={styles.cartBtn}
          onClick={() => dispatch(addToCart(seva))}
        >
          Add to Cart
        </button>
      ) : (
        <>
          <button className={styles.addedBtn} disabled>
            Added to Cart
          </button>

          <button
            className={styles.removeBtn}
            onClick={() => dispatch(removeFromCart(seva.id))}
          >
            Remove
          </button>
        </>
      )}
    </div>
  );
}