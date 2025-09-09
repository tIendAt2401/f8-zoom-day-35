import React from "react";
import styles from "./Weather.module.scss"
import icon1 from "./icons/icon1.png";
import icon2 from "./icons/icon2.png";
import icon3 from "./icons/icon3.png";
const weatherData = {
    "hanoi": { id: 1, name: "Hà Nội", temp: 28, weather: "Nắng", humidity: 65, icon: icon1 },
    "hcm": { id: 2, name: "TP.HCM", temp: 32, weather: "Có mây", humidity: 78, icon: icon2 },
    "danang": { id: 3, name: "Đà Nẵng", temp: 30, weather: "Mưa nhẹ", humidity: 82, icon: icon3 }
};

function DropDownItem({ cityKey, city }) {
    return (
        <option value={cityKey}>{city.name}</option>
    )
}
function MainDisplay({ city }) {
    if (!city) return null;
    return (
        <div className={styles["w-mid"]}>
            <div className={styles.city}>{city.name}</div>
            <div className={styles.desc}>{city.weather}</div>
            <div className={styles.icon}>
                <img src={city.icon} alt="Weather" className={styles["w-img"]} />
            </div>
            <div className={styles.temp}>
                <span>{city.temp}</span>
                <span className={styles.deg}>°C</span>
            </div>
        </div>
    )
}
function FooterDisplay({ city }) {
    if (!city) return null;
    return (
        <div className={styles["w-bottom"]}>
            <div className={styles["w-col"]}>
                <span className={styles.label}>humidity</span>
                <span className={styles.value}>{`${city.humidity}%`}</span>
            </div>
            <div className={styles["w-col"]}>
                <span className={styles.label}>temp</span>
                <span className={styles.value}>{`${city.temp}°C`}</span>
            </div>
            <div className={styles["w-col"]}>
                <span className={styles.label}>weather</span>
                <span className={styles.value}>{city.weather}</span>
            </div>
        </div>
    )
}
function WeatherApp() {
    const [selected, setSelected] = React.useState("hanoi");
    let city = weatherData[selected];
    return (
        <div className={styles.wrapper}>
            <div className={styles["container"]}>
                <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                    {
                        Object.entries(weatherData).map(([key, city]) => (
                            <DropDownItem key={city.id} cityKey={key} city={city} />
                        ))
                    }
                </select>
                <MainDisplay city={city} />
                <FooterDisplay city={city} />
            </div>
        </div>
    )
}
export default WeatherApp;