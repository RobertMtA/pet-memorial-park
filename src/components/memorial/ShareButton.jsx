import React, { useState, useEffect } from 'react'
import { 
  FaShare, 
  FaFacebook, 
  FaTwitter, 
  FaWhatsapp, 
  FaTelegram, 
  FaCopy, 
  FaTimes 
} from 'react-icons/fa'
import { getShares, incrementShareCount } from '../../lib/supabase'
import './ShareButton.css'

const ShareButton = ({ memorialId, petName, epitaph, compact = false }) => {
  const [showShareMenu, setShowShareMenu] = useState(false)
  const [copied, setCopied] = useState(false)
  const [shareCount, setShareCount] = useState(0)

  const shareUrl = `${window.location.origin}/memorial/${memorialId}`
  const shareTitle = `Memorial de ${petName}`
  const shareText = epitaph ? `"${epitaph}" - Recuerda a ${petName}` : `Recuerda a ${petName}`

  // Cargar contador de compartidos al montar el componente
  useEffect(() => {
    loadShareCount()
  }, [memorialId])

  const loadShareCount = async () => {
    try {
      const { data, error } = await getShares(memorialId)
      if (!error) {
        setShareCount(data || 0)
      }
    } catch (err) {
      console.error('Error loading share count:', err)
    }
  }

  const handleShare = async (option) => {
    // Incrementar contador de compartidos
    try {
      const { data, error } = await incrementShareCount(memorialId, null) // null para usuarios anónimos
      if (!error) {
        setShareCount(data)
      }
    } catch (err) {
      console.error('Error incrementing share count:', err)
    }

    // Abrir URL de compartir
    window.open(option.url, '_blank', 'width=600,height=400')
    setShowShareMenu(false)
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      
      // Incrementar contador de compartidos también para copiar enlace
      const { data, error } = await incrementShareCount(memorialId)
      if (!error) {
        setShareCount(data)
      }
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = shareUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      
      // Incrementar contador de compartidos
      const { data, error } = await incrementShareCount(memorialId)
      if (!error) {
        setShareCount(data)
      }
    }
  }

  const shareOptions = [
    {
      name: 'Facebook',
      icon: <FaFacebook />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`,
      color: '#1877f2'
    },
    {
      name: 'Twitter',
      icon: <FaTwitter />,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
      color: '#1da1f2'
    },
    {
      name: 'WhatsApp',
      icon: <FaWhatsapp />,
      url: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
      color: '#25d366'
    },
    {
      name: 'Telegram',
      icon: <FaTelegram />,
      url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
      color: '#0088cc'
    }
  ]

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl
        })
        
        // Incrementar contador de compartidos
        const { data, error } = await incrementShareCount(memorialId)
        if (!error) {
          setShareCount(data)
        }
        
        setShowShareMenu(false)
      } catch (err) {
        console.log('Error sharing:', err)
      }
    }
  }

  return (
    <div className="share-button-container">
      <button 
        className={`share-button ${compact ? 'compact' : ''}`}
        onClick={() => setShowShareMenu(!showShareMenu)}
        title="Compartir memorial"
      >
        <span className="share-icon"><FaShare /></span>
        {!compact && <span className="share-text">Compartir</span>}
        {shareCount > 0 && (
          <span className="share-count">{shareCount}</span>
        )}
      </button>

      {showShareMenu && (
        <>
          <div 
            className="share-overlay" 
            onClick={() => setShowShareMenu(false)}
          />
          <div className="share-menu">
            <div className="share-menu-header">
              <h4>Compartir Memorial</h4>
              <button 
                className="share-close"
                onClick={() => setShowShareMenu(false)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="share-options">
              {/* Native Share (if supported) */}
              {navigator.share && (
                <button 
                  className="share-option native-share"
                  onClick={handleNativeShare}
                >
                  <span className="share-option-icon">📱</span>
                  <span>Compartir</span>
                </button>
              )}

              {/* Social Media Options */}
              {shareOptions.map((option) => (
                <button
                  key={option.name}
                  className="share-option"
                  onClick={() => handleShare(option)}
                  style={{ '--option-color': option.color }}
                >
                  <span className="share-option-icon">{option.icon}</span>
                  <span>{option.name}</span>
                </button>
              ))}

              {/* Copy Link */}
              <button 
                className={`share-option copy-link ${copied ? 'copied' : ''}`}
                onClick={handleCopyLink}
              >
                <span className="share-option-icon">
                  {copied ? '✅' : <FaCopy />}
                </span>
                <span>{copied ? 'Copiado!' : 'Copiar enlace'}</span>
              </button>
            </div>

            <div className="share-preview">
              <div className="share-preview-title">{shareTitle}</div>
              <div className="share-preview-text">{shareText}</div>
              <div className="share-preview-url">{shareUrl}</div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default ShareButton