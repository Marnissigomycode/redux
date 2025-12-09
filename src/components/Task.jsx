import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleTodo, editTodo, removeTodo } from '../features/todos/todosSlice'

export default function Task({ task }) {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(task.description)

  const save = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    dispatch(editTodo({ id: task.id, description: trimmed }))
    setEditing(false)
  }

  return (
    <div className={`task ${task.isDone ? 'done' : ''}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTodo(task.id))}
      />

      {editing ? (
        <>
          <input value={text} onChange={(e) => setText(e.target.value)} />
          <button onClick={save}>Save</button>
          <button onClick={() => { setEditing(false); setText(task.description) }}>Cancel</button>
        </>
      ) : (
        <>
          <span className="desc">{task.description}</span>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => dispatch(removeTodo(task.id))}>Delete</button>
        </>
      )}
    </div>
  )
}
