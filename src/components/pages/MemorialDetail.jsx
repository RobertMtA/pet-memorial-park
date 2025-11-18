import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useMemorials } from '../context/MemorialContext'
import { useAuth } from '../auth/AuthContext'
import { 
  getMemorialPhotos, 
  addMultipleMemorialPhotos, 
  updateMemorialPhoto, 
  deleteMemorialPhoto,
  uploadPhotoFile,
  deletePhotoFile,
  getComments,
  getLikes
} from '../../lib/supabase'
import Comments from '../memorial/Comments'
import LikeButton from '../memorial/LikeButton'
import ShareButton from '../memorial/ShareButton'
import PhotoAlbum from '../memorial/PhotoAlbum'
import MemorialItems from '../MemorialItems'
import MemorialShopButton from '../memorial/MemorialShopButton'
import MemorialGifts from '../memorial/MemorialGifts'
import './MemorialDetail.css'

const MemorialDetail = () => {
  const { selectedMemorial, updateMemorialPhotos, updateMemorialLikes } = useMemorials()
  const { user } = useAuth()
  const [memorialPhotos, setMemorialPhotos] = useState([])
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(false)
  const [comments, setComments] = useState([])
  
  // Verificar si el usuario es el propietario del memorial
  const isOwner = user && selectedMemorial && user.id === selectedMemorial.user_id

  // Función para mapear nombres de flores a emojis
  const getFlowerEmoji = (flowerType) => {
    const flowerMap = {
      'Rosa Roja Eterna': '🌹',
      'Ramo de Lirios Blancos': '🤍',
      'Girasol de la Esperanza': '🌻',
      'Rosa Roja': '🌹',
      'Tulipán': '🌷',
      'Girasol': '🌻',
      'Lirio': '🌺',
      'Margarita': '🌼',
      'Ramo': '💐',
      'Lirios Blancos': '🤍',
      'Rosa Blanca': '🤍',
      'Claveles': '🌸',
      'Orquídea': '🌺',
      'Violetas': '💜'
    }
    
    // Buscar coincidencia exacta primero
    if (flowerMap[flowerType]) {
      return flowerMap[flowerType]
    }
    
    // Buscar coincidencia parcial
    for (const [key, emoji] of Object.entries(flowerMap)) {
      if (flowerType.toLowerCase().includes(key.toLowerCase()) || 
          key.toLowerCase().includes(flowerType.toLowerCase())) {
        return emoji
      }
    }
    
    // Emoji por defecto si no se encuentra coincidencia
    return '🌸'
  }

  // Cargar fotos, comentarios y likes del memorial al montar el componente
  useEffect(() => {
    if (selectedMemorial?.id) {
      console.log('=== MEMORIAL DETAIL USEEFFECT ===')
      console.log('Loading data for memorial:', selectedMemorial.id)
      
      loadMemorialPhotos()
      loadComments()
      
      // Cargar likes dinámicamente para el memorial de Luna
      if (selectedMemorial.id === '550e8400-e29b-41d4-a716-446655440000') {
        // Llamar directamente la función sin depender del callback
         const loadLikes = async () => {
           try {
             const { data: likes, error } = await getLikes(selectedMemorial.id)
             if (!error && likes) {
               updateMemorialLikes(selectedMemorial.id, likes)
             }
           } catch (err) {
             console.error('Error loading memorial likes:', err)
           }
         }
        loadLikes()
      }
    }
  }, [selectedMemorial?.id]) // Solo depende del ID del memorial

  const loadMemorialPhotos = async () => {
    if (!selectedMemorial?.id) return
    
    setIsLoadingPhotos(true)
    try {
      const { data, error } = await getMemorialPhotos(selectedMemorial.id)
      if (error) {
        console.error('Error loading memorial photos:', error)
        return
      }
      
      // Transformar datos de Supabase al formato esperado por PhotoAlbum
      const transformedPhotos = data.map(photo => ({
        id: photo.id,
        url: photo.url,
        name: photo.name || 'Foto sin nombre',
        description: photo.description || '',
        uploadDate: photo.upload_date,
        file_size: photo.file_size,
        file_type: photo.file_type,
        width: photo.width,
        height: photo.height
      }))
      
      setMemorialPhotos(transformedPhotos)
    } catch (error) {
      console.error('Error in loadMemorialPhotos:', error)
    } finally {
      setIsLoadingPhotos(false)
    }
  }

  // Función para cargar comentarios del memorial
  const loadComments = async () => {
    if (!selectedMemorial?.id) return
    
    console.log('=== LOADING COMMENTS ===')
    console.log('Memorial ID:', selectedMemorial.id)
    
    try {
      const { data, error } = await getComments(selectedMemorial.id)
      if (error) {
        console.error('Error loading comments:', error)
        return
      }
      
      console.log('Loaded comments:', data)
      setComments(data || [])
    } catch (error) {
      console.error('Error in loadComments:', error)
    }
  }

  // Función para añadir múltiples fotos
  const handleAddPhotos = async (newPhotos) => {
    if (!selectedMemorial?.id || !isOwner) return

    try {
      const photosToSave = []
      
      for (const photo of newPhotos) {
        // Subir archivo a Supabase Storage si existe
        let photoUrl = photo.url
        let fileSize = photo.file?.size
        let fileType = photo.file?.type
        let width = null
        let height = null
        
        if (photo.file) {
          // Generar ID único para la foto
          const photoId = crypto.randomUUID()
          
          const { data: uploadData, error: uploadError } = await uploadPhotoFile(
            photo.file, 
            selectedMemorial.id, 
            photoId
          )
          
          if (uploadError) {
            console.error('Error uploading photo:', uploadError)
            continue
          }
          
          photoUrl = uploadData.publicUrl
          
          // Obtener dimensiones de la imagen
          if (photo.file.type.startsWith('image/')) {
            const img = new Image()
            img.onload = () => {
              width = img.width
              height = img.height
            }
            img.src = photo.url
          }
        }
        
        photosToSave.push({
          id: crypto.randomUUID(),
          memorial_id: selectedMemorial.id,
          url: photoUrl,
          name: photo.name,
          description: photo.description || '',
          file_size: fileSize,
          file_type: fileType,
          width: width,
          height: height
        })
      }
      
      if (photosToSave.length > 0) {
        const { data, error } = await addMultipleMemorialPhotos(photosToSave)
        if (error) {
          console.error('Error saving photos:', error)
          alert('Error al guardar las fotos. Por favor, inténtalo de nuevo.')
          return
        }
        
        // Recargar fotos
        await loadMemorialPhotos()
        alert(`${photosToSave.length} foto(s) guardada(s) exitosamente.`)
      }
    } catch (error) {
      console.error('Error in handleAddPhotos:', error)
      alert('Error al procesar las fotos. Por favor, inténtalo de nuevo.')
    }
  }

  // Función para actualizar una foto
  const handleUpdatePhoto = async (photoId, updatedInfo) => {
    if (!isOwner) return

    try {
      const { data, error } = await updateMemorialPhoto(photoId, {
        name: updatedInfo.name,
        description: updatedInfo.description
      })
      
      if (error) {
        console.error('Error updating photo:', error)
        alert('Error al actualizar la foto.')
        return
      }
      
      // Actualizar estado local
      setMemorialPhotos(prev => 
        prev.map(photo => 
          photo.id === photoId 
            ? { ...photo, ...updatedInfo }
            : photo
        )
      )
    } catch (error) {
      console.error('Error in handleUpdatePhoto:', error)
      alert('Error al actualizar la foto.')
    }
  }

  // Función para eliminar una foto
  const handleDeletePhoto = async (photoId) => {
    if (!isOwner) return

    try {
      // Encontrar la foto para obtener la URL del archivo
      const photoToDelete = memorialPhotos.find(p => p.id === photoId)
      
      const { data, error } = await deleteMemorialPhoto(photoId)
      if (error) {
        console.error('Error deleting photo:', error)
        alert('Error al eliminar la foto.')
        return
      }
      
      // Eliminar archivo del storage si es necesario
      if (photoToDelete?.url?.includes('supabase')) {
        const filePath = photoToDelete.url.split('/').pop()
        await deletePhotoFile(`${selectedMemorial.id}/${filePath}`)
      }
      
      // Actualizar estado local
      setMemorialPhotos(prev => prev.filter(photo => photo.id !== photoId))
    } catch (error) {
      console.error('Error in handleDeletePhoto:', error)
      alert('Error al eliminar la foto.')
    }
  }

  if (!selectedMemorial) {
    return (
      <div className="memorial-detail">
        <div className="memorial-detail-container">
          <Link to="/cemetery" className="back-button">
            Volver al Cementerio
          </Link>
          <div className="memorial-detail-card">
            <div className="memorial-content">
              <p>No se ha seleccionado ningún memorial.</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="memorial-detail">
      <div className="memorial-detail-container">
        <Link to="/cemetery" className="back-button">
          Volver al Cementerio
        </Link>
        
        <div className="memorial-detail-card">
          <div className="memorial-header">
            <div className="memorial-photo">
              {selectedMemorial.photo ? (
                <img 
                  src={selectedMemorial.photo} 
                  alt={selectedMemorial.name}
                />
              ) : (
                '🐾'
              )}
            </div>
            <h1 className="memorial-name">{selectedMemorial.name}</h1>
            <p className="memorial-subtitle">{selectedMemorial.breed}</p>
            <div className="memorial-dates">
              {selectedMemorial.birthDate} - {selectedMemorial.deathDate}
            </div>
            
            {/* Action Buttons */}
            <div className="memorial-actions">
              <LikeButton 
                memorialId={selectedMemorial.id}
                initialLikes={selectedMemorial.likes || []}
              />
              <ShareButton 
                memorialId={selectedMemorial.id}
                petName={selectedMemorial.name}
                epitaph={selectedMemorial.description}
              />
            </div>
          </div>
          
          <div className="memorial-content">
            <div className="memorial-section">
              <h3>Descripción</h3>
              <div className="memorial-description">
                <p>{selectedMemorial.description}</p>
              </div>
            </div>
            
            {/* Memorial Gifts Section - Replaces old flowers and memorial items */}
            <MemorialGifts memorialId={selectedMemorial.id} />

            {/* Photo Album Section */}
            <div className="memorial-section">
              // ...
              {/* Álbum de Fotos - Solo visualización */}
              <PhotoAlbum 
                photos={memorialPhotos}
                onAddPhotos={null}
                onDeletePhoto={null}
                onUpdatePhoto={null}
                isOwner={false}
                isLoadingPhotos={isLoadingPhotos}
              />
            </div>

            {/* Comments Section */}
            <div className="memorial-section">
              <Comments 
                memorialId={selectedMemorial.id} 
                comments={comments}
                onCommentAdded={(newComment) => {
                  console.log('=== MEMORIAL DETAIL onCommentAdded ===')
                  console.log('New comment received:', newComment)
                  console.log('Current comments before update:', comments)
                  setComments(prev => {
                    const updated = [...prev, newComment]
                    console.log('Updated comments array:', updated)
                    return updated
                  })
                }}
              />
            </div>

            {/* Memorial Shop Section */}
            <MemorialShopButton 
              memorialId={selectedMemorial.id}
              memorialName={selectedMemorial.name}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default MemorialDetail