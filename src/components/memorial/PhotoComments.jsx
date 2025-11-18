import React, { useState, useEffect } from 'react'
import { addPhotoComment } from '../../lib/supabase'
import './PhotoComments.css'

const PhotoComments = ({ photoId, comments = [], onCommentAdded, compact = false }) => {
  const [newComment, setNewComment] = useState('')
  const [userName, setUserName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!newComment.trim() || !userName.trim()) {
      setError('Por favor completa todos los campos')
      return
    }

    setLoading(true)
    setError('')

    try {
      const { data, error } = await addPhotoComment(photoId, newComment.trim(), userName.trim())
      
      if (error) {
        setError('Error al agregar el comentario')
        console.error('Error adding photo comment:', error)
      } else {
        setNewComment('')
        setUserName('')
        if (onCommentAdded) {
          onCommentAdded(data[0])
        }
      }
    } catch (err) {
      setError('Error al agregar el comentario')
      console.error('Error adding photo comment:', err)
    }
    
    setLoading(false)
  }

  return (
    <div className={`photo-comments-section ${compact ? 'compact' : ''}`}>
      <h4 className="photo-comments-title">
        Comentarios ({comments.length})
      </h4>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="photo-comment-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor={`photoCommentUserName-${photoId}`}>Tu nombre:</label>
            <input
              type="text"
              id={`photoCommentUserName-${photoId}`}
              name="photoCommentUserName"
              placeholder="Tu nombre"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              autoComplete="name"
              required
              maxLength={50}
            />
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor={`photoCommentMessage-${photoId}`}>Mensaje:</label>
          <textarea
            id={`photoCommentMessage-${photoId}`}
            name="photoCommentMessage"
            placeholder="Comenta sobre esta foto..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
            maxLength={300}
            rows={2}
            autoComplete="off"
          />
          <div className="char-count">
            {newComment.length}/300
          </div>
        </div>

        {error && <div className="photo-comment-error">{error}</div>}

        <button 
          type="submit" 
          className="submit-photo-comment-btn"
          disabled={loading || !newComment.trim() || !userName.trim()}
        >
          {loading ? 'Enviando...' : 'Comentar'}
        </button>
      </form>

      {/* Comments List */}
      <div className="photo-comments-list">
        {comments.length === 0 ? (
          <div className="no-photo-comments">
            <p>Sé el primero en comentar esta foto.</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="photo-comment-item">
              <div className="photo-comment-header">
                <div className="photo-comment-author">
                  <span className="author-avatar">
                    {comment.user_name.charAt(0).toUpperCase()}
                  </span>
                  <span className="author-name">{comment.user_name}</span>
                </div>
                <div className="photo-comment-date">
                  {new Date(comment.created_at).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
              <div className="photo-comment-content">
                {comment.content}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default PhotoComments