import { useState } from 'react'
import './App.css'

function Todo() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')

  // Add a new todo
  const addTodo = () => {
    if (inputValue.trim() === '') return
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }
    
    setTodos([...todos, newTodo])
    setInputValue('')
  }

  // Toggle completion status
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addTodo()
  }

  return (
    <div className="app">
      <h1>📝 My To-Do List</h1>
      
      <div className="input-container">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="What needs to be done?"
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <div className="stats">
        {todos.filter(t => !t.completed).length} items left
      </div>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <span onClick={() => toggleTodo(todo.id)}>
              {todo.completed ? '✅' : '⭕'} {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="empty">No tasks yet. Add one above! 🎉</p>
      )}
    </div>
  )
}

export default Todo