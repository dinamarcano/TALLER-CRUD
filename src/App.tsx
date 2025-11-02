/**

 * The App component is the main entry point of the application.

 * It renders a logo of Vite and React, a counter and a button to increment the count.

 * It also renders a paragraph with a link to the documentation of Vite and React.

 */
import { Routes, Route } from 'react-router-dom'
import UserList from './components/UserList'
import UserForm from './components/UserForm'

function App() {
  return (
    <div className="App">
      <nav style={{ padding: '20px', borderBottom: '1px solid #ccc' }}>
        <a href="/" style={{ marginRight: '20px' }}>Lista de Usuarios</a>
        <a href="/create">Crear Usuario</a>
      </nav>
      
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/create" element={<UserForm />} />
        <Route path="/edit/:id" element={<UserForm />} />
      </Routes>
    </div>
  )
}

export default App