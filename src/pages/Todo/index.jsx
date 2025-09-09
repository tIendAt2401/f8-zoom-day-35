import React from "react";
import styles from "./Todo.module.scss"
function FormInput({ inputValue, handleInputChange, handleSubmit }) {
    return (
        <form action="" className={styles["todo-form"]} onSubmit={handleSubmit}>
            <input
                value={inputValue}
                onChange={handleInputChange}
                className={styles["todo-input"]}
                placeholder="Add new task..."
            />
            <button className={styles["todo-add-btn"]} type="submit">
                Add
            </button>
        </form>
    );
}
function EmptyState() {
    return (
        <p className={styles["todo-empty"]}>There is no task. Add your first task!</p>
    );
}
function TodoItem({ todo, handleCheck, handleDelete }) {
    return (
        <li className={styles["todo-item"]}>
            <input
                id={todo.id}
                onChange={handleCheck}
                checked={todo.completed}
                className={styles["todo-checkbox"]}
                type="checkbox"
            />
            <label htmlFor={todo.id} className={styles["todo-text"]}>
                {todo.text}
            </label>
            <button
                className={styles["todo-delete-btn"]}
                type="button"
                onClick={handleDelete}
            >
                Delete
            </button>
        </li>
    );
}
function StatItem({ label, value }) {
    return (
        <div className={styles["stat"]}>
            {label}: <strong>{value}</strong> task(s)
        </div>
    );
}
let uniqID = 0;
function TodoApp() {
    const [inputValue, setInputValue] = React.useState("");
    const [todos, setTodos] = React.useState([]);
    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            setTodos([
                ...todos,
                {
                    id: ++uniqID,
                    text: inputValue,
                    completed: false,
                }
            ]);
            setInputValue("");
        }
    }
    const handleCheck = (e, id) => {
        const value = e.target.checked;
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: value } : todo
            )
        );
    }
    const handleDelete = (id) => {
        setTodos(
            todos.filter((todo) => todo.id !== id)
        )
    }
    const completedCount = todos.filter((todo) => todo.completed).length
    const remainingCount = todos.filter((todo) => todo.completed === false).length;
    return (
        <div className={styles.wrapper}>
            <div className={styles["todo"]}>
                <header className={styles["todo-header"]}>
                    <h1 className={styles["todo-title"]}>Todo List</h1>
                </header>

                <FormInput
                    inputValue={inputValue}
                    handleInputChange={handleInputChange}
                    handleSubmit={handleSubmit}
                />

                {todos.length === 0 && <EmptyState />}

                <ul className={styles["todo-list"]}>
                    {todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            handleCheck={(e) => handleCheck(e, todo.id)}
                            handleDelete={() => handleDelete(todo.id)}
                        />
                    ))}
                </ul>

                <section className={styles["todo-stats"]}>
                    <StatItem label="Total" value={todos.length} />
                    <StatItem label="Completed" value={completedCount} />
                    <StatItem label="Remaining" value={remainingCount} />
                </section>
            </div>
        </div>
    )
}
export default TodoApp;