import React from "react";
import styles from "./Counter.module.scss"
function CounterPage() {
    let [value, setValue] = React.useState(0);

    return (
        <>
            <div className={styles.wrapper}>
                <div className={styles["container"]}>
                    <div className={styles["counter-section"]}>
                        <div className={styles["counter-display"]}>
                            <span className={`${styles[`${value === 0 ? "gray" : value > 0 ? "green" : "red"}`]} ${styles.counterValue}`}>{value}</span>
                            <p className={styles["counterText"]}>{value === 0 ? `Bằng không` : value > 0 ? `Số dương` : `Số âm`}</p>
                        </div>
                        <div className={styles["counter-controls"]}>
                            <li
                                className={`${styles["control-btn"]} ${styles.decrease}`}
                                onClick={() => setValue(value - 1)}
                            >
                                Decrease
                            </li>
                            <li
                                className={`${styles["control-btn"]} ${styles.reset}`}
                                onClick={() => setValue(0)}
                            >
                                Reset
                            </li>
                            <li
                                className={`${styles["control-btn"]} ${styles.increase}`}
                                onClick={() => setValue(value + 1)}
                            >
                                Increase
                            </li>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default CounterPage;