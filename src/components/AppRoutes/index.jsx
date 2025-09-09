import { BrowserRouter as Router, Routes, Route, HashRouter } from "react-router";
import Navigation from "../Navigation";
import Home from "../../pages/Home";
import CounterPage from "../../pages/Counter";
import TodoApp from "../../pages/Todo";
import ProfileCard from "../../pages/Profile";
import Products from "../../pages/Products";
import WeatherApp from "../../pages/Weather";
import CommentApp from "../../pages/Comments";
import Buttons from "../../pages/Buttons";
function AppRoutes() {
    return (
            <HashRouter>
                <Navigation />
                <Routes>
                    <Route
                        path="/"
                        element={<Home />}
                    />
                    <Route
                        path="/counter"
                        element={<CounterPage />}
                    />
                    <Route
                        path="/todo"
                        element={<TodoApp />}
                    />
                    <Route
                        path="/comments"
                        element={<CommentApp />}
                    />
                    <Route
                        path="/products"
                        element={<Products />}
                    />
                    <Route
                        path="/profile"
                        element={<ProfileCard />}
                    />
                    <Route
                        path="/weather"
                        element={<WeatherApp />}
                    />
                    <Route
                        path="/buttons"
                        element={<Buttons />}
                    />
                </Routes>
            </HashRouter>
    )
}
export default AppRoutes;