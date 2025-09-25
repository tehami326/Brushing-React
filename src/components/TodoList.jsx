import React, { useState } from 'react'

const TodoList = () => {

    const [todo, setTodo] = useState([]);
    const [newtodo, setNewTodo] = useState('');

    const handleSubmit = e => {
        e.preventDefault();

        if (newtodo.trim()) {
            setTodo([...todo, newtodo]);
            setNewTodo('');
        }
    }

    const handleChange = (e) => {
        setNewTodo(e.target.value);
    }

    return (
        <div>
            <h1>Todo List</h1>
            <form onSubmit={handleSubmit}>
                <input type='text' value={newtodo} onChange={handleChange} placeholder='Add new Todo List'></input>
                <button type='submit'>Add Todo</button>
            </form>

            <ul>
                {todo.map((todo, index) => {
                    return <li key={index}>{todo}</li>
                })}
            </ul>
        </div>
    )
}

export default TodoList
