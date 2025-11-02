import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../store'
import { createUser, updateUser } from '../store/userThunks'
import type { User } from '../types/user'

const UserForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  
  const users = useSelector((state: RootState) => state.users.users)
  const loading = useSelector((state: RootState) => state.users.loading)

  const [formData, setFormData] = useState<Omit<User, 'id'> | User>({
    name: '',
    username: '',
    email: '',
    phone: '',
    website: ''
  })

  // Precargar datos si estamos en modo edición
  useEffect(() => {
    if (id) {
      const userToEdit = users.find(user => user.id === parseInt(id))
      if (userToEdit) {
        setFormData(userToEdit)
      }
    }
  }, [id, users])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (id) {
      // Modo edición
      await dispatch(updateUser(formData as User))
    } else {
      // Modo creación
      await dispatch(createUser(formData as Omit<User, 'id'>))
    }
    
    navigate('/')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h1>{id ? 'Editar Usuario' : 'Crear Usuario'}</h1>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Nombre:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Teléfono:</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Sitio Web:</label>
          <input
            type="text"
            name="website"
            value={formData.website}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Guardando...' : (id ? 'Actualizar' : 'Crear')}
        </button>
      </form>
    </div>
  )
}

export default UserForm