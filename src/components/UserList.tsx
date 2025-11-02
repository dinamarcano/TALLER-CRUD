import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../store'
import { fetchUsers, deleteUser } from '../store/userThunks'

const UserList = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { users, loading, error } = useSelector((state: RootState) => state.users)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  const handleDelete = (userId: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este usuario?')) {
      dispatch(deleteUser(userId))
    }
  }

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Cargando usuarios...</div>
  if (error) return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Lista de Usuarios</h1>
        <Link 
          to="/create" 
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px'
          }}
        >
          Crear Usuario
        </Link>
      </div>

      {users.length === 0 ? (
        <p>No hay usuarios disponibles</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {users.map(user => (
            <div 
              key={user.id} 
              style={{
                border: '1px solid #ddd',
                padding: '15px',
                borderRadius: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 5px 0' }}>{user.name}</h3>
                <p style={{ margin: '0 0 5px 0', color: '#666' }}>@{user.username}</p>
                <p style={{ margin: '0 0 5px 0' }}>📧 {user.email}</p>
                <p style={{ margin: '0 0 5px 0' }}>📞 {user.phone}</p>
                <p style={{ margin: '0' }}>🌐 {user.website}</p>
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link 
                  to={`/edit/${user.id}`}
                  style={{
                    padding: '5px 10px',
                    backgroundColor: '#ffc107',
                    color: 'black',
                    textDecoration: 'none',
                    borderRadius: '4px'
                  }}
                >
                  Editar
                </Link>
                <button
                  onClick={() => handleDelete(user.id)}
                  style={{
                    padding: '5px 10px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default UserList