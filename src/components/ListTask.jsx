import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Task from './Task'
import { setFilter } from '../features/todos/todosSlice'

export default function ListTask() {
  const dispatch = useDispatch()
  const { todos, filter } = useSelector((state) => state.todos)

  const filtered = todos.filter((t) => {
    if (filter === 'all') return true
    if (filter === 'done') return t.isDone
    if (filter === 'not') return !t.isDone
    return true
  })

  return (
    <div className="list-task">
      <div className="filters">
        <button onClick={() => dispatch(setFilter('all'))} className={filter === 'all' ? 'active' : ''}>All</button>
        <button onClick={() => dispatch(setFilter('done'))} className={filter === 'done' ? 'active' : ''}>Done</button>
        <button onClick={() => dispatch(setFilter('not'))} className={filter === 'not' ? 'active' : ''}>Not Done</button>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">No tasks</p>
      ) : (
        <div className="tasks">
          {filtered.map((t) => (
            <Task key={t.id} task={t} />
          ))}
        </div>
      )}
    </div>
  )
}
