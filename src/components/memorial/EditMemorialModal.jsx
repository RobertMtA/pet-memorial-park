import React, { useState, useEffect } from 'react'
import { FaTimes, FaTrash, FaSave, FaUpload, FaExclamationTriangle } from 'react-icons/fa'
import { useMemorials } from '../context/MemorialContext'
import MemorialItems from '../MemorialItems'
import './EditMemorialModal.css'

const EditMemorialModal = ({ memorial, onClose }) => {
  const { editMemorial, removeMemorial } = useMemorials()
  const [formData, setFormData] = useState({
    name: '',
    type: 'Perro',
    breed: '',
    birth_date: '',
    death_date: '',
    description: '',
    epitaph: '',
    image_url: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const [imageLoading, setImageLoading] = useState(false)

  // Cargar datos del memorial al abrir el modal
  useEffect(() => {
    if (memorial) {
      setFormData({
        name: memorial.name || '',
        type: memorial.type || 'Perro',
        breed: memorial.breed || memorial.pet_type || '',
        birth_date: memorial.birth_date || memorial.birthDate || '',
        death_date: memorial.death_date || memorial.deathDate || '',
        description: memorial.description || '',
        epitaph: memorial.epitaph || '',
        image_url: memorial.image_url || memorial.photo || ''
      })
      
      // Establecer preview de imagen existente
      if (memorial.image_url || memorial.photo) {
        setImagePreview(memorial.image_url || memorial.photo)
      }
    }
  }, [memorial])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Función para manejar archivos de imagen
  const handleImageFile = (file) => {
    if (!file) return
    
    setImageLoading(true)
    
    // Validar tamaño (máximo 5MB)
    const maxSize = 5 * 1024 * 1024 // 5MB en bytes
    if (file.size > maxSize) {
      setMessage('❌ La imagen es muy grande. Por favor selecciona una imagen menor a 5MB.')
      setMessageType('error')
      setImageLoading(false)
      return
    }
    
    // Verificar tipos específicos permitidos
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      setMessage('❌ Formato no soportado. Por favor usa JPG, PNG, GIF o WebP.')
      setMessageType('error')
      setImageLoading(false)
      return
    }
    
    setImageFile(file)
    
    // Crear preview de la imagen
    const reader = new FileReader()
    reader.onload = (e) => {
      setImagePreview(e.target.result)
      setFormData(prev => ({
        ...prev,
        image_url: e.target.result
      }))
      setImageLoading(false)
      setMessage('✅ Imagen cargada correctamente')
      setMessageType('success')
      setTimeout(() => setMessage(''), 3000)
    }
    reader.onerror = () => {
      setMessage('❌ Error al cargar la imagen. Por favor intenta con otra imagen.')
      setMessageType('error')
      setImageLoading(false)
    }
    reader.readAsDataURL(file)
  }

  // Función para manejar cambio de archivo
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleImageFile(e.target.files[0])
    }
  }

  // Funciones para drag & drop
  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')

    try {
      // Validaciones básicas
      if (!formData.name.trim()) {
        throw new Error('El nombre de la mascota es requerido')
      }

      // Preparar datos para Supabase
      const memorialData = {
        name: formData.name.trim(),
        pet_type: formData.breed.trim(),
        birth_date: formData.birth_date || null,
        death_date: formData.death_date || null,
        description: formData.description.trim(),
        epitaph: formData.epitaph.trim(),
        image_url: formData.image_url.trim() || null
      }

      await editMemorial(memorial.id, memorialData)
      
      setMessage('Memorial actualizado exitosamente')
      setMessageType('success')
      
      // Cerrar modal después de 2 segundos
      setTimeout(() => {
        onClose()
      }, 2000)

    } catch (error) {
      console.error('Error updating memorial:', error)
      setMessage(error.message || 'Error al actualizar el memorial')
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteMemorial = async () => {
    setIsDeleting(true)
    setMessage('')

    try {
      await removeMemorial(memorial.id)
      
      setMessage('Memorial eliminado exitosamente')
      setMessageType('success')
      
      // Cerrar modal después de 2 segundos
      setTimeout(() => {
        onClose()
      }, 2000)

    } catch (error) {
      console.error('Error deleting memorial:', error)
      setMessage(error.message || 'Error al eliminar el memorial')
      setMessageType('error')
    } finally {
      setIsDeleting(false)
      setShowDeleteConfirm(false)
    }
  }

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true)
  }

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false)
  }

  return (
    <div className="edit-modal-overlay" onClick={onClose}>
      <div className="edit-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="edit-modal-header">
          <h2>Editar Memorial</h2>
          <button className="close-btn" onClick={onClose}><FaTimes /></button>
        </div>

        {message && (
          <div className={`message ${messageType}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="edit-memorial-form">
          <div className="form-group">
            <label htmlFor="name">Nombre de la mascota *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Ej: Luna, Max, Bella..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">Tipo de mascota</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="Perro">Perro</option>
              <option value="Gato">Gato</option>
              <option value="Ave">Ave</option>
              <option value="Pez">Pez</option>
              <option value="Conejo">Conejo</option>
              <option value="Hamster">Hamster</option>
              <option value="Otro">Otro</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="breed">Raza</label>
            <input
              type="text"
              id="breed"
              name="breed"
              value={formData.breed}
              onChange={handleChange}
              placeholder="Ej: Golden Retriever, Persa, etc."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="birth_date">Fecha de nacimiento</label>
              <input
                type="date"
                id="birth_date"
                name="birth_date"
                value={formData.birth_date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="death_date">Fecha de fallecimiento</label>
              <input
                type="date"
                id="death_date"
                name="death_date"
                value={formData.death_date}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Descripción</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Comparte los recuerdos más especiales de tu mascota..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="epitaph">Epitafio</label>
            <input
              type="text"
              id="epitaph"
              name="epitaph"
              value={formData.epitaph}
              onChange={handleChange}
              placeholder="Ej: Siempre en nuestros corazones 💖"
            />
          </div>

          <div className="form-group">
            <label>Foto de tu mascota:</label>
            
            {/* Área de drag & drop */}
            <div 
              className={`image-upload-area ${dragActive ? 'drag-active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => !imagePreview && document.getElementById('edit-photo-file').click()}
            >
              {imagePreview ? (
                <div className="image-preview-container">
                  <img 
                    src={imagePreview} 
                    alt="Vista previa" 
                    className="image-preview"
                  />
                  <div className="image-overlay">
                    <button 
                      type="button" 
                      className="change-image-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        document.getElementById('edit-photo-file').click()
                      }}
                      disabled={imageLoading}
                    >
                      {imageLoading ? '⏳ Cargando...' : 'Cambiar imagen'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="upload-placeholder">
                  {imageLoading ? (
                    <>
                      <div className="upload-icon loading">⏳</div>
                      <p>Procesando imagen...</p>
                      <p className="upload-hint">Por favor espera un momento</p>
                    </>
                  ) : (
                    <>
                      <div className="upload-icon">📷</div>
                      <p>Arrastra una imagen aquí o toca para seleccionar</p>
                      <p className="upload-hint">Acepta JPG, PNG, GIF (máx. 5MB)</p>
                    </>
                  )}
                </div>
              )}
              
              <input
                type="file"
                id="edit-photo-file"
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>
            
            {/* Opción alternativa: URL */}
            <div className="url-option">
              <p>O ingresa una URL de imagen:</p>
              <input
                type="url"
                id="image_url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="https://ejemplo.com/imagen.jpg"
              />
            </div>
          </div>

          {/* Sección de Flores y Velas */}
          <div className="form-group memorial-items-section">
            <label>Flores y Velas del Memorial</label>
            <div className="memorial-items-container">
              <MemorialItems 
                memorialId={memorial.id} 
                isOwner={true}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={handleDeleteClick} className="btn-delete">
              <FaTrash /> Eliminar Memorial
            </button>
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancelar
            </button>
            <button type="submit" disabled={isLoading} className="btn-save">
              <FaSave /> {isLoading ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </form>

        {/* Modal de confirmación de eliminación */}
        {showDeleteConfirm && (
          <div className="delete-confirm-overlay">
            <div className="delete-confirm-modal">
              <div className="delete-confirm-header">
                <h3><FaExclamationTriangle /> Confirmar Eliminación</h3>
              </div>
              <div className="delete-confirm-body">
                <p>¿Estás seguro de que quieres eliminar el memorial de <strong>{memorial.name}</strong>?</p>
                <p className="delete-warning">Esta acción no se puede deshacer.</p>
              </div>
              <div className="delete-confirm-actions">
                <button 
                  type="button" 
                  onClick={handleCancelDelete} 
                  className="btn-cancel"
                  disabled={isDeleting}
                >
                  Cancelar
                </button>
                <button 
                  type="button" 
                  onClick={handleDeleteMemorial} 
                  className="btn-delete-confirm"
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Eliminando...' : '🗑️ Eliminar'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default EditMemorialModal