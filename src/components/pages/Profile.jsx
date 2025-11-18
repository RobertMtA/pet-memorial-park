import React, { useState, useEffect } from 'react'
import { useMemorials } from '../context/MemorialContext'
import { useAuth } from '../auth/AuthContext'
import EditMemorialModal from '../memorial/EditMemorialModal'
import PhotoAlbum from '../memorial/PhotoAlbum'
import { getUserPhotos, uploadPhoto, deletePhoto, updatePhoto, getUserProfile, updateProfile } from '../../lib/supabase'
import './Profile.css'

const Profile = () => {
  const { memorials } = useMemorials()
  const { user } = useAuth()
  const [profileUser, setProfileUser] = useState({
    name: 'Usuario Demo',
    email: 'usuario@ejemplo.com',
    joinDate: '2024-01-15',
    avatar: null
  })

  // Estado para el álbum de fotos del usuario
  const [userPhotos, setUserPhotos] = useState([])
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(true)

  const [isEditing, setIsEditing] = useState(false)
  const [editingMemorial, setEditingMemorial] = useState(null)
  const [editForm, setEditForm] = useState({
    name: profileUser.name,
    email: profileUser.email
  })

  // Cargar fotos del usuario al montar el componente
  useEffect(() => {
    if (user) {
      loadUserPhotos()
      loadUserProfile()
    }
  }, [user])

  const loadUserProfile = async () => {
    if (!user) return
    
    try {
      const { data: profile, error } = await getUserProfile(user.id)
      if (error) {
        console.error('Error cargando perfil:', error)
        return
      }
      
      if (profile) {
        setProfileUser({
          name: profile.full_name || user.user_metadata?.full_name || 'Usuario Demo',
          email: profile.email || user.email || 'usuario@ejemplo.com',
          joinDate: profile.created_at ? new Date(profile.created_at).toISOString().split('T')[0] : '2024-01-15',
          avatar: profile.avatar_url || null
        })
        
        setEditForm({
          name: profile.full_name || user.user_metadata?.full_name || 'Usuario Demo',
          email: profile.email || user.email || 'usuario@ejemplo.com'
        })
      }
    } catch (error) {
      console.error('Error cargando perfil del usuario:', error)
    }
  }

  const loadUserPhotos = async () => {
    try {
      setIsLoadingPhotos(true)
      const photos = await getUserPhotos(user.id)
      setUserPhotos(photos)
    } catch (error) {
      console.error('Error cargando fotos del usuario:', error)
    } finally {
      setIsLoadingPhotos(false)
    }
  }

  // Filtrar memoriales del usuario actual
  const userMemorials = user ? 
    memorials.filter(memorial => memorial.user_id === user.id) : 
    []

  const handleEditSubmit = async (e) => {
    e.preventDefault()
    
    if (!user) return
    
    try {
      const profileData = {
        full_name: editForm.name,
        email: editForm.email
      }
      
      const { data, error } = await updateProfile(user.id, profileData)
      
      if (error) {
        console.error('Error actualizando perfil:', error)
        alert('Error al guardar los cambios. Por favor, inténtalo de nuevo.')
        return
      }
      
      // Actualizar el estado local solo si la actualización fue exitosa
      setProfileUser(prev => ({
        ...prev,
        name: editForm.name,
        email: editForm.email
      }))
      
      setIsEditing(false)
      alert('Perfil actualizado correctamente')
      
    } catch (error) {
      console.error('Error actualizando perfil:', error)
      alert('Error al guardar los cambios. Por favor, inténtalo de nuevo.')
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleEditMemorial = (memorial) => {
    setEditingMemorial(memorial)
  }

  // Función para manejar la eliminación de fotos
  const handleDeletePhoto = async (photoId) => {
    try {
      await deletePhoto(photoId)
      // Recargar las fotos desde la base de datos
      await loadUserPhotos()
    } catch (error) {
      console.error('Error eliminando foto:', error)
      throw error
    }
  }

  // Función para manejar la actualización de fotos
  const handleUpdatePhoto = async (photoId, updates) => {
    try {
      await updatePhoto(photoId, updates)
      // Recargar las fotos desde la base de datos
      await loadUserPhotos()
    } catch (error) {
      console.error('Error actualizando foto:', error)
      throw error
    }
  }

  const handleCloseEditModal = () => {
    setEditingMemorial(null)
  }
  
  const handleAddPhotos = async (photoObjects) => {
    try {
      // Extraer los archivos File reales de los objetos de foto
      const uploadPromises = photoObjects.map(photoObj => {
        const file = photoObj.file || photoObj // Usar photoObj.file si existe, sino el objeto completo
        return uploadPhoto(file, user.id)
      })
      const uploadedPhotos = await Promise.all(uploadPromises)
      
      // Actualizar el estado con las nuevas fotos
      setUserPhotos(prev => [...prev, ...uploadedPhotos])
      
      // Recargar las fotos desde la base de datos para asegurar sincronización
      await loadUserPhotos()
      
      return uploadedPhotos
    } catch (error) {
      console.error('Error subiendo fotos:', error)
      throw error
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'numeric', 
      year: 'numeric'
    })
  }

  return (
    <div className="profile">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar">
            {profileUser.avatar ? (
              <img src={profileUser.avatar} alt="Avatar" />
            ) : (
              <div className="avatar-placeholder">
                {profileUser.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          
          <div className="profile-info">
            {isEditing ? (
              <form onSubmit={handleEditSubmit} className="edit-form">
                <input
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={handleInputChange}
                  placeholder="Nombre"
                  required
                />
                <input
                  type="email"
                  name="email"
                  value={editForm.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  required
                />
                <div className="form-buttons">
                  <button type="submit" className="btn btn-primary">
                    Guardar
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h1>{profileUser.name}</h1>
                <p className="email">{profileUser.email}</p>
                <p className="join-date">Miembro desde: {formatDate(profileUser.joinDate)}</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => setIsEditing(true)}
                >
                  Editar Perfil
                </button>
              </>
            )}
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <h3>{userMemorials.length}</h3>
            <p>Memoriales Creados</p>
          </div>
          <div className="stat-card">
            <h3>0</h3>
            <p>Flores Enviadas</p>
          </div>
          <div className="stat-card">
            <h3>0</h3>
            <p>Visitas Recibidas</p>
          </div>
        </div>

        <div className="user-memorials">
          <h2>Mis Memoriales</h2>
          {userMemorials.length > 0 ? (
            <div className="memorials-grid">
              {userMemorials.map(memorial => (
                <div key={memorial.id} className="memorial-card">
                  <div className="memorial-image">
                    {memorial.image_url ? (
                      <img src={memorial.image_url} alt={memorial.pet_name} />
                    ) : (
                      <div className="image-placeholder">
                        📷
                      </div>
                    )}
                  </div>
                  <div className="memorial-info">
                    <h3>{memorial.pet_name}</h3>
                    <p>{memorial.pet_type}</p>
                    <p className="dates">
                      {formatDate(memorial.birth_date)} - {formatDate(memorial.death_date)}
                    </p>
                    <p className="description">{memorial.description}</p>
                    <div className="memorial-actions">
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleEditMemorial(memorial)}
                      >
                        ✏️ Editar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-memorials">
              <p>Aún no has creado ningún memorial.</p>
              <a href="/create-memorial" className="btn btn-primary">
                Crear Mi Primer Memorial
              </a>
            </div>
          )}
        </div>

        {/* Álbum de Fotos */}
        <PhotoAlbum 
          photos={userPhotos}
          onAddPhotos={handleAddPhotos}
          onDeletePhoto={handleDeletePhoto}
          onUpdatePhoto={handleUpdatePhoto}
          isOwner={true}
          isLoadingPhotos={isLoadingPhotos}
        />
      </div>

      {/* Modal de edición */}
      {editingMemorial && (
        <EditMemorialModal
          memorial={editingMemorial}
          onClose={handleCloseEditModal}
        />
      )}
    </div>
  )
}

export default Profile