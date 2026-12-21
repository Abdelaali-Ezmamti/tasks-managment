import React, { useState } from 'react'
import { useAlert } from '../context/AlertContext'

const Todo = ({ id, title, description, deleteTodo, handlCheckIsDone, isItDone, setTodos }) => {
    const [updatedTodo, setUpdatedTodo] = useState({ title, description })
    const [edit, setEdit] = useState(false)
    const { showAlert } = useAlert()

    function handleUpdateTodo(tId) {
        setTodos(todos => todos.map(t =>
            t.id === tId
                ? { ...t, title: updatedTodo.title, description: updatedTodo.description }
                : t
        ))
        showAlert("Updated successfully")
    }

    const cardStyle = {
        backgroundColor: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
        padding: '20px',
        marginBottom: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        borderLeft: isItDone ? '5px solid #22c55e' : '5px solid #ef4444'
    }

    const buttonStyle = {
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        padding: '9px 14px',
        color: '#ffffff'
    }

    return (
        <div style={cardStyle}>
            <div>
                <h1 style={{
                    margin: '0 0 8px',
                    fontSize: '22px',
                    color: '#1f2937',
                    textDecoration: isItDone ? 'line-through' : 'none'
                }}>
                    {title}
                </h1>
                <h4 style={{
                    margin: 0,
                    color: '#6b7280',
                    fontWeight: '400',
                    lineHeight: '1.5'
                }}>
                    {description}
                </h4>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                <button
                    style={{ ...buttonStyle, backgroundColor: '#ef4444' }}
                    onClick={() => {
                        if (window.confirm('Do you want to delete this task?')) {
                            deleteTodo(id)
                        }
                    }}
                >
                    Delete
                </button>

                {!edit ? (
                    <button
                        style={{ ...buttonStyle, backgroundColor: '#3b82f6' }}
                        onClick={() => setEdit(true)}
                    >
                        Edit
                    </button>
                ) : (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', flex: '1' }}>
                        <input
                            type="text"
                            value={updatedTodo.title}
                            onChange={(e) => setUpdatedTodo({ ...updatedTodo, title: e.target.value })}
                            style={{
                                flex: '1 1 180px',
                                border: '1px solid #d1d5db',
                                borderRadius: '8px',
                                padding: '9px 10px'
                            }}
                        />
                        <input
                            type="text"
                            value={updatedTodo.description}
                            onChange={(e) => setUpdatedTodo({ ...updatedTodo, description: e.target.value })}
                            style={{
                                flex: '1 1 180px',
                                border: '1px solid #d1d5db',
                                borderRadius: '8px',
                                padding: '9px 10px'
                            }}
                        />
                        <button
                            style={{ ...buttonStyle, backgroundColor: '#22c55e' }}
                            onClick={() => {
                                handleUpdateTodo(id)
                                setEdit(false)
                            }}
                        >
                            Update
                        </button>
                    </div>
                )}

                <button
                    onClick={() => handlCheckIsDone(id)}
                    style={{
                        ...buttonStyle,
                        backgroundColor: isItDone ? '#22c55e' : '#64748b'
                    }}
                >
                    {isItDone ? 'Completed' : 'Done'}
                </button>
            </div>
        </div>
    )
}

export default Todo
