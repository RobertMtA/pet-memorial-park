import React, { useState, useEffect } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { togglePhotoLike } from '../../lib/supabase'
import { useAuth } from '../auth/AuthContext'
import './PhotoLikeButton.css'

const PhotoLikeButton = ({ photoId, initialLikes = [], onLikeToggle, compact = true }) => {
  const { user } = useAuth()
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLikes(initialLikes)
  }, [initialLikes])

  useEffect(() => {
    // Check if current user has liked this photo
    if (user) {
      const userLike = likes.find(like => like.user_id === user.id)
      setIsLiked(!!userLike)
    } else {
      // For anonymous users, check localStorage
      const anonymousPhotoLikes = JSON.parse(localStorage.getItem('anonymousPhotoLikes') || '[]')
      setIsLiked(anonymousPhotoLikes.includes(photoId))
    }
  }, [user, likes, photoId])

  const handleLike = async () => {
    setLoading(true)

    try {
      if (user) {
        // Authenticated user
        const { liked, error } = await togglePhotoLike(photoId, user.id)
        
        if (error) {
          console.error('Error toggling photo like:', error)
        } else {
          setIsLiked(liked)
          
          // Update likes count
          let newLikes
          if (liked) {
            const newLike = { id: Date.now(), user_id: user.id, photo_id: photoId }
            newLikes = [...likes, newLike]
          } else {
            newLikes = likes.filter(like => like.user_id !== user.id)
          }
          
          setLikes(newLikes)
          
          if (onLikeToggle) {
            onLikeToggle(liked, newLikes.length)
          }
        }
      } else {
        // Anonymous user - use localStorage
        const anonymousPhotoLikes = JSON.parse(localStorage.getItem('anonymousPhotoLikes') || '[]')
        
        if (isLiked) {
          // Remove like
          const updatedLikes = anonymousPhotoLikes.filter(id => id !== photoId)
          localStorage.setItem('anonymousPhotoLikes', JSON.stringify(updatedLikes))
          setIsLiked(false)
          const newLikes = likes.slice(0, -1) // Remove one like for display
          setLikes(newLikes)
          
          if (onLikeToggle) {
            onLikeToggle(false, newLikes.length)
          }
        } else {
          // Add like
          const updatedLikes = [...anonymousPhotoLikes, photoId]
          localStorage.setItem('anonymousPhotoLikes', JSON.stringify(updatedLikes))
          setIsLiked(true)
          const newLikes = [...likes, { id: Date.now(), anonymous: true }] // Add one like for display
          setLikes(newLikes)
          
          if (onLikeToggle) {
            onLikeToggle(true, newLikes.length)
          }
        }
      }
    } catch (error) {
      console.error('Error handling photo like:', error)
    }
    
    setLoading(false)
  }

  return (
    <button 
      className={`photo-like-button ${isLiked ? 'liked' : ''} ${loading ? 'loading' : ''} ${compact ? 'compact' : ''}`}
      onClick={handleLike}
      disabled={loading}
      title={isLiked ? 'Quitar me gusta' : 'Me gusta'}
    >
      <span className="photo-like-icon">
        {isLiked ? <FaHeart /> : <FaRegHeart />}
      </span>
      <span className="photo-like-count">
        {likes.length}
      </span>
      {!compact && (
        <span className="photo-like-text">
          {likes.length === 1 ? 'Me gusta' : 'Me gusta'}
        </span>
      )}
    </button>
  )
}

export default PhotoLikeButton