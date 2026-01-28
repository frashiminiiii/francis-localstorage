import { useRef, useState } from 'react';
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [users, setUsers] = useState([])
  const [editId, setEditId] = useState(null)
  
  const inputRef = useRef(null)
  
  const saveToLocalStorage = (data) => {
      localStorage.setItem('users' , JSON.stringify(data))
  }

  const addUser = () => {
    const newUser = {
      id: Date.now(),
      name
    }
    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    saveToLocalStorage(updatedUsers)
    setName("");
    inputRef.current.focus();
  }

  return (
    <div>
      <h1>React CRUD with localStorage</h1>
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter name: "
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <button onClick={addUser}>Add</button>
    </div>
  );
}

export default App
