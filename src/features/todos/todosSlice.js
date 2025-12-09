import { createSlice, nanoid } from '@reduxjs/toolkit'

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    todos: [],
    filter: 'all',
  },
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.todos.unshift(action.payload)
      },
      prepare(description) {
        return {
          payload: {
            id: nanoid(),
            description,
            isDone: false,
          },
        }
      },
    },
    toggleTodo(state, action) {
      const todo = state.todos.find((t) => t.id === action.payload)
      if (todo) todo.isDone = !todo.isDone
    },
    editTodo(state, action) {
      const { id, description } = action.payload
      const todo = state.todos.find((t) => t.id === id)
      if (todo) todo.description = description
    },
    removeTodo(state, action) {
      state.todos = state.todos.filter((t) => t.id !== action.payload)
    },
    setFilter(state, action) {
      state.filter = action.payload
    },
  },
})

export const { addTodo, toggleTodo, editTodo, removeTodo, setFilter } = todosSlice.actions
export default todosSlice.reducer
