import React, { useState, useRef } from 'react';
import { togglePhotoLike, getPhotoLikes } from '../../lib/supabase';
import './PhotoAlbum.css';

const PhotoAlbum = ({ photos = [], onAddPhoto, onDeletePhoto, onUpdatePhoto, isOwner = false }) => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [editingCaption, setEditingCaption] = useState(null);
  const [tempCaption, setTempCaption] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = async (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    setIsUploading(true);
    
    try {
      for (const file of files) {
        if (file.type.startsWith('image/')) {
          const photoData = {
            id: Date.now() + Math.random(),
            url: URL.createObjectURL(file),
            caption: '',
            uploadDate: new Date().toISOString(),
            likes: 0,
            comments: []
          };
          
          if (onAddPhoto) {
            await onAddPhoto(photoData);
          }
        }
      }
    } catch (error) {
      console.error('Error uploading photos:', error);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handlePhotoClick = (photo) => {
    setSelectedPhoto(photo);
  };

  const handleLike = async (photoId) => {
    console.log('=== HANDLE LIKE CALLED ===');
    console.log('Photo ID:', photoId);
    
    try {
      // Usar un userId temporal (en una app real, esto vendría del contexto de autenticación)
      const userId = 'temp-user-id';
      console.log('User ID:', userId);
      
      // Toggle the like
      console.log('Calling togglePhotoLike...');
      const { liked, error } = await togglePhotoLike(photoId, userId);
      console.log('togglePhotoLike result:', { liked, error });
      
      if (error) {
        console.error('Error al dar like:', error);
        return;
      }
      
      // Obtener el conteo actualizado de likes
      console.log('Calling getPhotoLikes...');
      const { data: likesData, error: likesError } = await getPhotoLikes(photoId);
      console.log('getPhotoLikes result:', { likesData, likesError });
      
      if (likesError) {
        console.error('Error al obtener likes:', likesError);
        return;
      }
      
      const likesCount = likesData?.length || 0;
      console.log('Likes count:', likesCount);
      
      // Encontrar la foto y actualizarla
      const photo = photos.find(p => p.id === photoId);
      console.log('Found photo:', photo);
      console.log('onUpdatePhoto function:', onUpdatePhoto);
      
      if (photo && onUpdatePhoto) {
        const updatedPhoto = { ...photo, likes: likesCount };
        console.log('Updated photo:', updatedPhoto);
        onUpdatePhoto(photoId, updatedPhoto);
        
        // Actualizar la foto seleccionada si es la misma
        if (selectedPhoto && selectedPhoto.id === photoId) {
          console.log('Updating selected photo');
          setSelectedPhoto(updatedPhoto);
        }
      }
    } catch (error) {
      console.error('Error al dar like:', error);
    }
  };

  const handleCloseModal = () => {
    setSelectedPhoto(null);
  };

  const handleEditCaption = (photoId, currentCaption) => {
    setEditingCaption(photoId);
    setTempCaption(currentCaption || '');
  };

  const handleSaveCaption = (photoId) => {
    if (onUpdatePhoto) {
      const photo = photos.find(p => p.id === photoId);
      if (photo) {
        onUpdatePhoto(photoId, { ...photo, caption: tempCaption });
      }
    }
    setEditingCaption(null);
    setTempCaption('');
  };

  const handleCancelEdit = () => {
    setEditingCaption(null);
    setTempCaption('');
  };

  return (
    <div className="photo-album">
      <div className="album-header">
        <h3>Álbum de Fotos</h3>
        {isOwner && (
          <div className="upload-section">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              multiple
              accept="image/*"
              className="file-input"
              id="photo-upload"
            />
            <label htmlFor="photo-upload" className="upload-btn">
              {isUploading ? 'Subiendo...' : '+ Agregar Fotos'}
            </label>
          </div>
        )}
      </div>

      {photos.length === 0 ? (
        <div className="empty-album">
          <p>No hay fotos en el álbum</p>
          {isOwner && <p>Haz clic en "Agregar Fotos" para comenzar</p>}
        </div>
      ) : (
        <div className="photo-grid">
          {photos.map((photo) => (
            <div 
              key={photo.id} 
              className="photo-item"
              onClick={() => handlePhotoClick(photo)}
            >
              <img 
                src={photo.url} 
                alt={photo.caption || 'Foto del memorial'} 
                loading="lazy"
              />
              <div className="photo-overlay">
                <div className="photo-stats">
                  <button 
                    className="like-btn-mini"
                    onClick={(e) => {
                      e.stopPropagation(); // Evitar que se abra el modal
                      console.log('MINI LIKE BUTTON CLICKED!');
                      handleLike(photo.id);
                    }}
                  >
                    ❤️ {photo.likes || 0}
                  </button>
                </div>
              </div>
              
              {/* Tarjeta de descripción en el pie de la imagen */}
              <div className="photo-caption-card">
                {isOwner && editingCaption === photo.id ? (
                  <div className="caption-edit-form">
                    <textarea
                      value={tempCaption}
                      onChange={(e) => setTempCaption(e.target.value)}
                      placeholder="Escribe una descripción..."
                      className="caption-input"
                      autoFocus
                      rows="2"
                    />
                    <div className="caption-buttons">
                      <button 
                        className="save-caption-btn"
                        onClick={() => handleSaveCaption(photo.id)}
                      >
                        ✓
                      </button>
                      <button 
                        className="cancel-caption-btn"
                        onClick={handleCancelEdit}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="caption-display">
                    <p className="photo-caption-text">
                      {photo.caption || 'Sin descripción'}
                    </p>
                    {isOwner && (
                      <button 
                        className="edit-caption-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditCaption(photo.id, photo.caption);
                        }}
                        title="Editar descripción"
                      >
                        ✏️
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedPhoto && (
        <div className="photo-modal" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={handleCloseModal}>×</button>
            
            <div className="modal-image-container">
              <img 
                src={selectedPhoto.url} 
                alt={selectedPhoto.caption || 'Foto del memorial'} 
              />
            </div>

            <div className="modal-info">
              <div className="photo-actions">
                <button 
                  className="like-btn"
                  onClick={() => {
                    console.log('LIKE BUTTON CLICKED!');
                    handleLike(selectedPhoto.id);
                  }}
                >
                  ❤️ {selectedPhoto.likes || 0}
                </button>
              </div>

              {selectedPhoto.caption && (
                <p className="photo-caption">{selectedPhoto.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoAlbum;