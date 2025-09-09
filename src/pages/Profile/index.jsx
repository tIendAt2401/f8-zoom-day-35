import React from "react";
import styles from "./Profile.module.scss"
import image from './image.png'
function SkeletonItem() {
    return (
        <div className={`${styles.row} ${styles["sk-row"]}`}>
            <div className={`${styles.label} ${styles.skeleton}`}></div>
            <div className={`${styles.value} ${styles.skeleton}`}></div>
        </div>
    )
}
function Skeleton() {
    const items = [...Array(7)];
    return (
        <div className={`${styles.profile} ${styles["cart__skeketon"]}`}>
            <div className={styles.header}>
                <div className={`${styles.avatar} ${styles.skeleton}`}></div>
                <div className={`${styles.skeleton} ${styles["sk-title"]}`}></div>
            </div>
            <div className={styles.rows}>
                {items.map((_, index) => (
                    <SkeletonItem key={index} />
                ))}
            </div>
            <div className={styles.shimmer}></div>
        </div>
    )
}
function ProfileDetail({ user }) {
    return (
        <div className={`${styles.profile} ${styles["card__data"]}`}>
            <div className={styles.header}>
                <div className={styles.avatar}>
                    <img src={image} alt="" className={styles["avatar-img"]} />
                </div>
                <div className={styles.title}>User Info</div>
            </div>

            <div className={styles.rows}>
                <div className={styles.row}>
                    <div className={styles.label}>Name</div>
                    <div className={styles.value} data-field="name">{user.name}</div>
                </div>

                <div className={styles.row}>
                    <div className={styles.label}>Username</div>
                    <div className={styles.value} data-field="username">{user.username}</div>
                </div>

                <div className={styles.row}>
                    <div className={styles.label}>Email</div>
                    <div className={styles.value} data-field="email">{user.email}</div>
                </div>

                <div className={styles.row}>
                    <div className={styles.label}>Phone</div>
                    <div className={styles.value} data-field="phone">{user.phone}</div>
                </div>

                <div className={styles.row}>
                    <div className={styles.label}>Website</div>
                    <div>
                        <a href="hildegard.org" className={styles.link} target="_blank">{user.website}</a>
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.label}>Address</div>
                    <div className={styles.value} data-field="phone">
                        {`${user.address.street}, ${user.address.city}`}
                    </div>
                </div>
            </div>
        </div>
    )
}
function ProfileCard() {
    const [user, setUser] = React.useState(null);
    const [isLoading, setLoading] = React.useState(true);
    React.useEffect(
        () => {
            setTimeout(() => {
                fetch('https://jsonplaceholder.typicode.com/users/1')
                    .then((res) => res.json())
                    .then((user) => {
                        setUser(user);
                        setLoading(false);
                    })
            }, 3000)
        }
        , []);
    return (
        <div className={styles.wrapper}>
            {isLoading && <Skeleton />}
            {user && <ProfileDetail user={user} />}
        </div>
    )
}
export default ProfileCard;