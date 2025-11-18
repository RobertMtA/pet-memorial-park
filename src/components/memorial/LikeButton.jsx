import React, { useState, useEffect } from 'react'
import { toggleLike } from '../../lib/supabase'
import { useAuth } from '../auth/AuthContext'
import { useMemorials } from '../context/MemorialContext'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import './LikeButton.css'

const LikeButton = ({ memorialId, initialLikes = [], onLikeToggle, compact = false }) => {
  const { user } = useAuth()
  const { updateMemorialLikes } = useMemorials()
  const [likes, setLikes] = useState(initialLikes)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLikes(initialLikes)
  }, [initialLikes])

  const handleLike = async () => {
    setLoading(true)

    try {
      const { liked, totalLikes, error } = await toggleLike(memorialId, user?.id)
      
      if (error) {
        console.error('Error toggling like:', error)
      } else {
        // Recargar los likes desde la fuente de verdad
        const { data: updatedLikes } = await import('../../lib/supabase').then(module => 
          module.getLikes(memorialId)
        )
        
        if (updatedLikes) {
          setLikes(updatedLikes)
          updateMemorialLikes(memorialId, updatedLikes)
          
          if (onLikeToggle) {
            onLikeToggle(liked, totalLikes || updatedLikes.length)
          }
        }
      }
    } catch (error) {
      console.error('Error handling like:', error)
    }
    
    setLoading(false)
  }

  return (
    <button 
      className={`like-button ${loading ? 'loading' : ''} ${compact ? 'compact' : ''}`}
      onClick={handleLike}
      disabled={loading}
      title="Me gusta"
    >
      <span className="like-icon">
        <FaHeart />
      </span>
      <span className="like-count">
        {likes.length}
      </span>
      {!compact && (
        <span className="like-text">
          {likes.length === 1 ? 'Me gusta' : 'Me gusta'}
        </span>
      )}
    </button>
  )
}

export default LikeButton