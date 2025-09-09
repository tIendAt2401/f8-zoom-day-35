import Button from '../../components/Button/Button'
import styles from './Buttons.module.scss'
function Buttons() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.container}>
                <h1 className={styles.heading}>Buttons Demo</h1>
                <div className={styles.buttons}>
                    <Button color="alert" onClick={() => alert("Alert Button")}>
                        Alert Button
                    </Button>
                    <Button className={styles.customBtn} onClick={() => alert("CustomBtn")}>
                        Custome Button
                    </Button>
                    <Button loading color="secondary">
                        <span>Loading Button</span>
                    </Button>
                    <Button disabled>
                        <span>Disable Button</span>
                    </Button>
                </div>
                <div className={styles.buttons}>
                    <Button size='small'>Small Button</Button>
                    <Button size='medium'>Medium Button</Button>
                    <Button size='large'>Large Button</Button>
                </div>
                <div className={styles.buttons}>
                    <Button>
                        Normal
                    </Button>
                    <Button color="primary">
                        Primary
                    </Button>
                    <Button color="secondary">
                        Secondary
                    </Button>
                </div>
                <div className={styles.buttons}>
                    <Button rounded>
                        Rounded
                    </Button>
                    <Button rounded bordered>
                        Bordered
                    </Button>
                    <Button href="https://www.google.com/?hl=vi" rounded target="_blank" color="primary">
                        Go to Google
                    </Button>
                </div>
                <div className={styles.buttons}>
                    <Button color="primary" >
                        <span>Send Email</span>
                    </Button>
                    
                </div>
            </div>
        </div>
    )
}
export default Buttons;