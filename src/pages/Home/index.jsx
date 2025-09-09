import styles from './Home.module.scss'
function Home() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.container}>
                <h1 className={styles.heading}>Home Page</h1>
            </div>
        </div>
    )
}
export default Home;