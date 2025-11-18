import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { addComment } from '../../lib/supabase'
import { FaGift, FaHeart } from 'react-icons/fa'
import './Comments.css'

const Comments = ({ memorialId, comments = [], onCommentAdded }) => {
  const [newComment, setNewComment] = useState('')
  const [userName, setUserName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    console.log('=== COMMENT SUBMISSION DEBUG ===')
    console.log('Memorial ID:', memorialId)
    console.log('New Comment:', newComment.trim())
    console.log('User Name:', userName.trim())
    console.log('Comments array length before:', comments.length)
    
    if (!newComment.trim() || !userName.trim()) {
      setError('Por favor completa todos los campos')
      return
    }

    setLoading(true)
    setError('')

    try {
      console.log('Calling addComment function...')
      const { data, error } = await addComment(memorialId, newComment.trim(), userName.trim())
      
      console.log('addComment response:', { data, error })
      
      if (error) {
        setError('Error al agregar el comentario')
        console.error('Error adding comment:', error)
      } else {
        console.log('Comment added successfully:', data)
        setNewComment('')
        setUserName('')
        if (onCommentAdded) {
          console.log('Calling onCommentAdded with:', data[0])
          onCommentAdded(data[0])
        } else {
          console.log('onCommentAdded callback not provided')
        }
      }
    } catch (err) {
      setError('Error al agregar el comentario')
      console.error('Error adding comment:', err)
    }
    
    setLoading(false)
  }

  return (
    <div className="comments-section">
      <div className="comments-header">
        <h3 className="comments-title">
          Comentarios ({comments.length})
        </h3>
        
        {/* Gift Button */}
        <div className="gift-actions">
          <Link to="/shop" className="gift-button">
            <FaGift className="gift-icon" />
            <span>Enviar un Regalo</span>
          </Link>
          <div className="gift-subtitle">
            <FaHeart className="heart-icon" />
            <span>Flores, velas y recuerdos especiales</span>
          </div>
        </div>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="comment-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="commentUserName">Tu nombre:</label>
            <input
              type="text"
              id="commentUserName"
              name="commentUserName"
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
          <label htmlFor="commentMessage">Mensaje:</label>
          <textarea
            id="commentMessage"
            name="commentMessage"
            placeholder="Deja un mensaje de condolencias o recuerdo..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
            maxLength={500}
            rows={3}
            autoComplete="off"
          />
          <div className="char-count">
            {newComment.length}/500
          </div>
        </div>

        {error && <div className="comment-error">{error}</div>}

        <button 
          type="submit" 
          className="submit-comment-btn"
          disabled={loading || !newComment.trim() || !userName.trim()}
        >
          {loading ? 'Enviando...' : 'Enviar Comentario'}
        </button>
      </form>

      {/* Comments List */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <div className="no-comments">
            <p>Aún no hay comentarios. Sé el primero en dejar un mensaje de condolencias.</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <div className="comment-header">
                <div className="comment-author">
                  <span className="author-avatar">
                    {comment.user_name.charAt(0).toUpperCase()}
                  </span>
                  <span className="author-name">{comment.user_name}</span>
                </div>
                <div className="comment-date">
                  {new Date(comment.created_at).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
              <div className="comment-content">
                {comment.content}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Comments