import React, { useState } from 'react'
import { useMemorials } from '../context/MemorialContext'
import { useAuth } from '../auth/AuthContext'
import { FaPaw, FaCalendarAlt, FaFileAlt, FaImage, FaSave } from 'react-icons/fa'
import './CreateMemorial.css'

const CreateMemorial = () => {
  const { addMemorial } = useMemorials()
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    type: 'Perro',
    breed: '',
    birthDate: '',
    deathDate: '',
    description: '',
    photo: ''
  })
  const [showSuccess, setShowSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [dragActive, setDragActive] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Función para manejar la carga de archivos
  const handleFileChange = (e) => {
    const file = e.target.files[0]
    handleImageFile(file)
  }

  // Función para procesar el archivo de imagen
  const handleImageFile = (file) => {
    // Validaciones
    if (!file) return
    
    // Verificar que sea una imagen
    if (!file.type.startsWith('image/')) {
      alert('❌ Por favor selecciona un archivo de imagen válido (JPG, PNG, GIF, etc.)')
      return
    }
    
    // Verificar tamaño (máximo 5MB)
    const maxSize = 5 * 1024 * 1024 // 5MB en bytes
    if (file.size > maxSize) {
      alert('❌ La imagen es muy grande. Por favor selecciona una imagen menor a 5MB.')
      return
    }
    
    // Verificar tipos específicos permitidos
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      alert('❌ Formato no soportado. Por favor usa JPG, PNG, GIF o WebP.')
      return
    }
    
    setImageFile(file)
    
    // Crear preview de la imagen
    const reader = new FileReader()
    reader.onload = (e) => {
      setImagePreview(e.target.result)
      setFormData(prev => ({
        ...prev,
        photo: e.target.result
      }))
    }
    reader.onerror = () => {
      alert('❌ Error al cargar la imagen. Por favor intenta con otra imagen.')
    }
    reader.readAsDataURL(file)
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
    setIsSubmitting(true)
    
    try {
      // Verificar que el usuario esté autenticado
      if (!user) {
        console.error('Usuario no autenticado')
        alert('Debes iniciar sesión para crear un memorial')
        setIsSubmitting(false)
        return
      }

      // Validar campos requeridos
      if (!formData.name.trim()) {
        alert('Por favor ingresa el nombre de tu mascota')
        setIsSubmitting(false)
        return
      }

      if (!formData.description.trim()) {
        alert('Por favor ingresa una descripción para el memorial')
        setIsSubmitting(false)
        return
      }

      // Mapear los campos del formulario a los nombres correctos de la base de datos
      const newMemorial = {
        user_id: user.id,
        pet_name: formData.name.trim(),
        pet_type: formData.type.toLowerCase(),
        birth_date: formData.birthDate || null,
        death_date: formData.deathDate || null,
        description: formData.description.trim(),
        epitaph: formData.description.trim(),
        // Por ahora usar una imagen por defecto o la URL si se proporcionó
        image_url: formData.photo || '/images/default-avatar.png'
      }
      
      console.log('Creando memorial con datos:', newMemorial)
      
      const result = await addMemorial(newMemorial)
      console.log('Memorial creado exitosamente:', result)
      
      // Reset form
      setFormData({
        name: '',
        type: 'Perro',
        breed: '',
        birthDate: '',
        deathDate: '',
        description: '',
        photo: ''
      })
      setImageFile(null)
      setImagePreview('')
      
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 5000)
    } catch (error) {
      console.error('Error creating memorial:', error)
      alert(`Error al crear el memorial: ${error.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="create-memorial">
      <h1>✨ Crear Memorial ✨</h1>
      <form onSubmit={handleSubmit} className="memorial-form">
        {showSuccess && (
          <div className="success-message">
            🎉 ¡Memorial creado exitosamente! Tu mascota ahora tiene un lugar especial en nuestro cementerio virtual.
          </div>
        )}

        <div className="form-section">
          <h3>Información Básica</h3>
          
          <div className="form-group">
            <label htmlFor="name"><FaPaw /> Nombre de la mascota:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ej: Luna, Max, Mimi..."
              required
            />
          </div>

          <div className="form-group">
            <label>Tipo de mascota:</label>
            <div className="pet-type-selector">
              {[
                { value: 'Perro', icon: '🐕', label: 'Perro' },
                { value: 'Gato', icon: '🐱', label: 'Gato' },
                { value: 'Ave', icon: '🐦', label: 'Ave' },
                { value: 'Conejo', icon: '🐰', label: 'Conejo' },
                { value: 'Pez', icon: '🐠', label: 'Pez' },
                { value: 'Otro', icon: '🐾', label: 'Otro' }
              ].map(pet => (
                <div
                  key={pet.value}
                  className={`pet-type-option ${formData.type === pet.value ? 'selected' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, type: pet.value }))}
                >
                  <span className="icon">{pet.icon}</span>
                  <span>{pet.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="breed"><FaPaw /> Raza:</label>
            <input
              type="text"
              id="breed"
              name="breed"
              value={formData.breed}
              onChange={handleChange}
              placeholder="Ej: Golden Retriever, Persa, Canario..."
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Fechas Importantes</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="birthDate"><FaCalendarAlt /> Fecha de nacimiento:</label>
              <input
                type="date"
                id="birthDate"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="deathDate"><FaCalendarAlt /> Fecha de fallecimiento:</label>
              <input
                type="date"
                id="deathDate"
                name="deathDate"
                value={formData.deathDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Recuerdos y Foto</h3>
          
          <div className="form-group">
            <label><FaImage /> Foto de tu mascota:</label>
            
            {/* Área de drag & drop */}
            <div 
              className={`image-upload-area ${dragActive ? 'drag-active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => !imagePreview && document.getElementById('photo-file').click()}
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
                      onClick={() => document.getElementById('photo-file').click()}
                    >
                      Cambiar imagen
                    </button>
                  </div>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <div className="upload-icon">📷</div>
                  <p>Arrastra una imagen aquí o haz clic para seleccionar</p>
                  <p className="upload-hint">Acepta JPG, PNG, GIF (máx. 5MB)</p>
                </div>
              )}
              
              <input
                type="file"
                id="photo-file"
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
                id="photo"
                name="photo"
                value={formData.photo}
                onChange={handleChange}
                placeholder="https://ejemplo.com/foto.jpg"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description"><FaFileAlt /> Descripción y recuerdos:</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Comparte algunos recuerdos especiales, su personalidad, lo que más te gustaba de tu mascota..."
              required
            />
          </div>
        </div>

        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting}
        >
          <FaSave /> {isSubmitting ? 'Creando Memorial...' : 'Crear Memorial'}
        </button>
      </form>
    </div>
  )
}

export default CreateMemorial