import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSevas,
  selectSevas,
  selectSevaLoading,
  selectSevaHasMore,
  selectSevaPage,
} from "../../redux/slices/sevaSlice";

import SevaCard from "../../components/SevaCard/SevaCard";
import styles from "./Home.module.css";

export default function Home() {
  const dispatch = useDispatch();

  const sevas = useSelector(selectSevas);
  const loading = useSelector(selectSevaLoading);
  const hasMore = useSelector(selectSevaHasMore);
  const page = useSelector(selectSevaPage);

  useEffect(() => {
    if (sevas.length === 0) {
      dispatch(fetchSevas({ page: 1, pageSize: 6 }));
    }
  }, [dispatch, sevas.length]);

  const loadMore = () => {
    dispatch(fetchSevas({ page: page + 1, pageSize: 6 }));
  };

  return (
    <div className={styles.home}>
      <h2 className={styles.heading}>Available Sevas</h2>

      <div className={styles.sevaGrid}>
        {sevas.map((seva) => (
          <SevaCard key={seva.id} seva={seva} />
        ))}
      </div>

      {loading && <p className={styles.loading}>Loading...</p>}

      {!loading && hasMore && (
        <button className={styles.loadMoreBtn} onClick={loadMore}>View More</button>
      )}
    </div>
  );
}