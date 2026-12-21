import React, { useEffect, useMemo, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import Todo from './Todo'
import { useContext } from 'react'
import { AlertContext } from '../context/AlertContext'
const TodoList = () => {
    const styles = {
        container: {
            maxWidth: '680px',
            maxHeight: '80vh',
            overflowY: 'auto',
            margin: '40px auto',
            padding: '24px',
            background: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(15, 23, 42, 0.12)',
            fontFamily: 'Inter, Arial, sans-serif',
            color: '#1e293b'
        },
        addRow: {
            display: 'flex',
            gap: '10px'
        },
        input: {
            flex: 1,
            minWidth: 0,
            padding: '12px 14px',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            fontSize: '15px',
            outline: 'none'
        },
        button: {
            padding: '10px 16px',
            border: 'none',
            borderRadius: '10px',
            background: '#2563eb',
            color: '#ffffff',
            fontWeight: 600,
            cursor: 'pointer'
        },
        filters: {
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap'
        },
        divider: {
            border: 0,
            height: '1px',
            background: '#e2e8f0',
            margin: '20px 0'
        },
        todoWrapper: {
            marginBottom: '10px',
            padding: '4px',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            background: '#f8fafc'
        }
    }

    const { showAlert } = useContext(AlertContext)
    const [newTodo, setNewTodo] = useState('')
    const [filter, setFilter] = useState('all')

    const [todos, setTodos] = useState([
        { id: uuidv4(), title: 'task 1', description: 'owjofjweoijf pjwefj ewpjfp 1', isItDone: false },
        { id: uuidv4(), title: 'task 2', description: 'owjofjweoijf pjwefj ewpjfp 2', isItDone: false },
        { id: uuidv4(), title: 'task 3', description: 'owjofjweoijf pjwefj ewpjfp 3', isItDone: false },
        { id: uuidv4(), title: 'task 4', description: 'owjofjweoijf pjwefj ewpjfp 4', isItDone: false },
    ])

    useEffect(() => {
        const updatedTodos = JSON.parse(localStorage.getItem('todos')) ?? []
        setTodos(updatedTodos)
    }, [])

    function addNewTodo() {
        if (!newTodo.trim()) return
        const updatedTodos = [...todos, { id: uuidv4(), title: newTodo.trim(), description: '', isItDone: false }]
        setTodos(updatedTodos)
        localStorage.setItem('todos', JSON.stringify(updatedTodos))
        setNewTodo('')
        showAlert("Added successfully")
    }

    function deleteTodo(id) {
        const updatedTodos = todos.filter(td => td.id !== id)
        setTodos(updatedTodos)
        localStorage.setItem('todos', JSON.stringify(updatedTodos))
        showAlert("Deleted successfully")
    }

    function handlCheckIsDone(id) {
        const updatedTodos = todos.map(t => {
            if (t.id === id) {
                t.isItDone = !t.isItDone
            }
            return t
        })
        setTodos(updatedTodos)
        localStorage.setItem('todos', JSON.stringify(updatedTodos))
        showAlert("Modified successfully")
    }

    function handlDisplayAll() {
        setFilter('all')
    }
    function handlDisplayDone() {
        setFilter('done')
    }
    function handlDisplayNotDone() {
        setFilter('notDone')
    }

    const filteredTodos = useMemo(() => {
        return todos.filter(t => {
            if (filter === 'done') return t.isItDone
            if (filter === 'notDone') return !t.isItDone
            return true
        })
    }, [todos, filter])

    const filterButton = (name) => ({
        ...styles.button,
        background: filter === name ? '#1d4ed8' : '#e2e8f0',
        color: filter === name ? '#ffffff' : '#334155'
    })

    return (
        <div style={styles.container}>
            <div style={styles.addRow}>
                <input
                    style={styles.input}
                    type="text"
                    value={newTodo}
                    placeholder="Add a new task..."
                    onChange={(e) => setNewTodo(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addNewTodo()}
                />
                <button
                    style={{
                        ...styles.button,
                        background: newTodo.trim().length === 0 ? '#94a3b8' : styles.button.background,
                        cursor: newTodo.trim().length === 0 ? 'not-allowed' : 'pointer'
                    }}
                    disabled={newTodo.length === 0}
                    onClick={addNewTodo}
                >Add task</button>
            </div>

            <hr style={styles.divider} />

            <div style={styles.filters}>
                <button style={filterButton('all')} onClick={handlDisplayAll}>All</button>
                <button style={filterButton('done')} onClick={handlDisplayDone}>Done</button>
                <button style={filterButton('notDone')} onClick={handlDisplayNotDone}>Not done yet</button>
            </div>

            <hr style={styles.divider} />

            {filteredTodos.map(todo => (
                <div key={todo.id} style={styles.todoWrapper}>
                    <Todo setTodos={setTodos} handlCheckIsDone={handlCheckIsDone} deleteTodo={deleteTodo} {...todo} />
                </div>
            ))}
        </div>
    )
}

export default TodoList
