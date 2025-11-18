import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getMemorials, createMemorial, addFlower, updateMemorial, deleteMemorial, getLikes } from '../../lib/supabase'

const MemorialContext = createContext()

export const useMemorials = () => useContext(MemorialContext)

export const MemorialProvider = ({ children }) => {
  const [memorials, setMemorials] = useState([])
  const [selectedMemorial, setSelectedMemorial] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Cargar memoriales desde Supabase al inicializar
  useEffect(() => {
    loadMemorials()
  }, [])

  const loadMemorials = async () => {
    try {
      setLoading(true)
      setError(null)
      const { data, error } = await getMemorials()
      
      if (error) {
        console.error('Error loading memorials:', error)
        setError(error.message)
        // Fallback a memorial de muestra si hay error
        setMemorials([{
          id: '550e8400-e29b-41d4-a716-446655440000',
          name: 'Luna',
          type: 'Perro',
          breed: 'Golden Retriever',
          birthDate: '2018-03-15',
          deathDate: '2024-01-10',
          dates: '2018 - 2024',
          description: 'Una compañera fiel y amorosa que llenó nuestros corazones de alegría durante 6 maravillosos años.',
          epitaph: 'Siempre en nuestros corazones 💖',
          image: '/images/default-avatar.png',
          owner: 'Familia García',
          createdAt: '2024-01-15T10:00:00.000Z',
          tombstone_type: 'premium',
          is_premium: true,
          flowers: [
            {
              id: 'flower-1',
              type: 'Rosa Roja Eterna',
              message: 'Con amor infinito, siempre te recordaremos',
              from: 'Familia García',
              createdAt: '2024-01-15T14:30:00.000Z'
            },
            {
              id: 'flower-2',
              type: 'Ramo de Lirios Blancos',
              message: 'Descansa en paz, querida Luna',
              from: 'Vecinos del barrio',
              createdAt: '2024-01-16T09:15:00.000Z'
            },
            {
              id: 'flower-3',
              type: 'Girasol de la Esperanza',
              message: 'Tu alegría siempre brillará en nuestros corazones',
              from: 'Amigos del parque',
              createdAt: '2024-01-17T16:45:00.000Z'
            }
          ],
          memorial_items: [
            {
              id: 'item-1',
              product_id: 'vela-1',
              product_name: 'Vela Conmemorativa Dorada',
              product_category: 'velas',
              quantity: 2,
              message: 'Que tu luz siempre nos guíe',
              applied_at: '2024-01-15T15:00:00.000Z'
            },
            {
              id: 'item-2',
              product_id: 'marco-1',
              product_name: 'Marco de Fotos Dorado',
              product_category: 'accesorios',
              quantity: 1,
              message: 'Para guardar tus mejores recuerdos',
              applied_at: '2024-01-16T10:30:00.000Z'
            },
            {
              id: 'item-3',
              product_id: 'placa-1',
              product_name: 'Placa Conmemorativa Premium',
              product_category: 'accesorios',
              quantity: 1,
              message: 'Luna - Compañera Fiel y Amorosa',
              applied_at: '2024-01-17T12:00:00.000Z'
            },
            {
              id: 'item-4',
              product_id: 'collar-1',
              product_name: 'Collar Conmemorativo',
              product_category: 'accesorios',
              quantity: 1,
              message: 'Su collar favorito, ahora eterno',
              applied_at: '2024-01-18T14:20:00.000Z'
            }
          ],
          likes: [
            {
              id: 'like-1',
              user_name: 'María González',
              createdAt: '2024-01-15T16:00:00.000Z'
            },
            {
              id: 'like-2',
              user_name: 'Carlos Rodríguez',
              createdAt: '2024-01-16T11:30:00.000Z'
            },
            {
              id: 'like-3',
              user_name: 'Ana Martínez',
              createdAt: '2024-01-17T13:45:00.000Z'
            }
          ],
          comments: [
            {
              id: 'comment-1',
              user_name: 'María González',
              content: 'Luna era una perrita muy especial. Siempre nos alegraba el día cuando la veíamos en el parque. Mis condolencias para toda la familia.',
              createdAt: '2024-01-15T17:30:00.000Z'
            },
            {
              id: 'comment-2',
              user_name: 'Carlos Rodríguez',
              content: 'Qué hermoso memorial para Luna. Se nota todo el amor que le tenían. Descanse en paz.',
              createdAt: '2024-01-16T12:15:00.000Z'
            }
          ],
          photos: [
            {
              id: 'photo-1',
              url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop&crop=face',
              caption: 'Luna jugando en el parque',
              uploadedAt: '2024-01-10T10:00:00.000Z'
            },
            {
              id: 'photo-2',
              url: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop&crop=face',
              caption: 'Su lugar favorito para dormir',
              uploadedAt: '2024-01-08T15:30:00.000Z'
            },
            {
              id: 'photo-3',
              url: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=400&fit=crop&crop=face',
              caption: 'Primer día en casa',
              uploadedAt: '2024-01-05T09:15:00.000Z'
            }
          ]
        }])
      } else {
        // Transformar datos de Supabase al formato esperado por la UI
        const transformedMemorials = data.map(memorial => ({
          ...memorial,
          dates: `${memorial.birth_date || 'N/A'} - ${memorial.death_date || 'N/A'}`,
          birthDate: memorial.birth_date,
          deathDate: memorial.death_date,
          breed: memorial.pet_type,
          photo: memorial.image_url,
          flowers: memorial.flowers || [],
          likes: memorial.likes || [],
          comments: memorial.comments || [],
          photos: memorial.photos || []
        }))
        
        // Siempre incluir el memorial de muestra al final
        const sampleMemorial = {
          id: '550e8400-e29b-41d4-a716-446655440000',
          name: 'Luna',
          type: 'Perro',
          breed: 'Golden Retriever',
          birthDate: '2018-03-15',
          deathDate: '2024-01-10',
          dates: '2018 - 2024',
          description: 'Una compañera fiel y amorosa que llenó nuestros corazones de alegría durante 6 maravillosos años.',
          epitaph: 'Siempre en nuestros corazones 💖',
          image: '/images/default-avatar.png',
          owner: 'Familia García',
          createdAt: '2024-01-15T10:00:00.000Z',
          tombstone_type: 'premium',
          is_premium: true,
          flowers: [
            {
              id: 'flower-1',
              type: 'Rosa Roja Eterna',
              message: 'Con amor infinito, siempre te recordaremos',
              from: 'Familia García',
              createdAt: '2024-01-15T14:30:00.000Z'
            },
            {
              id: 'flower-2',
              type: 'Ramo de Lirios Blancos',
              message: 'Descansa en paz, querida Luna',
              from: 'Vecinos del barrio',
              createdAt: '2024-01-16T09:15:00.000Z'
            },
            {
              id: 'flower-3',
              type: 'Girasol de la Esperanza',
              message: 'Tu alegría siempre brillará en nuestros corazones',
              from: 'Amigos del parque',
              createdAt: '2024-01-17T16:45:00.000Z'
            }
          ],
          memorial_items: [
            {
              id: 'item-1',
              product_id: 'vela-1',
              product_name: 'Vela Conmemorativa Dorada',
              product_category: 'velas',
              quantity: 2,
              message: 'Que tu luz siempre nos guíe',
              applied_at: '2024-01-15T15:00:00.000Z'
            },
            {
              id: 'item-2',
              product_id: 'marco-1',
              product_name: 'Marco de Fotos Dorado',
              product_category: 'accesorios',
              quantity: 1,
              message: 'Para guardar tus mejores recuerdos',
              applied_at: '2024-01-16T10:30:00.000Z'
            },
            {
              id: 'item-3',
              product_id: 'placa-1',
              product_name: 'Placa Conmemorativa Premium',
              product_category: 'accesorios',
              quantity: 1,
              message: 'Luna - Compañera Fiel y Amorosa',
              applied_at: '2024-01-17T12:00:00.000Z'
            },
            {
              id: 'item-4',
              product_id: 'collar-1',
              product_name: 'Collar Conmemorativo',
              product_category: 'accesorios',
              quantity: 1,
              message: 'Su collar favorito, ahora eterno',
              applied_at: '2024-01-18T14:20:00.000Z'
            }
          ],
          likes: [
            {
              id: 'like-1',
              user_name: 'María González',
              createdAt: '2024-01-15T16:00:00.000Z'
            },
            {
              id: 'like-2',
              user_name: 'Carlos Rodríguez',
              createdAt: '2024-01-16T11:30:00.000Z'
            },
            {
              id: 'like-3',
              user_name: 'Ana Martínez',
              createdAt: '2024-01-17T13:45:00.000Z'
            }
          ],
          comments: [
            {
              id: 'comment-1',
              user_name: 'María González',
              content: 'Luna era una perrita muy especial. Siempre nos alegraba el día cuando la veíamos en el parque. Mis condolencias para toda la familia.',
              createdAt: '2024-01-15T17:30:00.000Z'
            },
            {
              id: 'comment-2',
              user_name: 'Carlos Rodríguez',
              content: 'Qué hermoso memorial para Luna. Se nota todo el amor que le tenían. Descanse en paz.',
              createdAt: '2024-01-16T12:15:00.000Z'
            }
          ],
          photos: [
            {
              id: 'photo-1',
              url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop&crop=face',
              caption: 'Luna jugando en el parque',
              uploadedAt: '2024-01-10T14:30:00.000Z'
            },
            {
              id: 'photo-2',
              url: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop&crop=face',
              caption: 'Durmiendo en su lugar favorito',
              uploadedAt: '2024-01-08T16:45:00.000Z'
            },
            {
              id: 'photo-3',
              url: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=400&fit=crop&crop=face',
              caption: 'Primer día en casa',
              uploadedAt: '2024-01-05T09:15:00.000Z'
            }
          ]
        }
        
        setMemorials([...transformedMemorials, sampleMemorial])
      }
    } catch (err) {
      console.error('Error in loadMemorials:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const addMemorial = async (memorial) => {
    try {
      const { data, error } = await createMemorial(memorial)
      
      if (error) {
        console.error('Error creating memorial:', error)
        throw new Error(error.message)
      }
      
      // Recargar memoriales para obtener los datos actualizados
      await loadMemorials()
      return data
    } catch (err) {
      console.error('Error in addMemorial:', err)
      throw err
    }
  }

  const editMemorial = async (memorialId, memorialData) => {
    try {
      const { data, error } = await updateMemorial(memorialId, memorialData)
      
      if (error) {
        console.error('Error updating memorial:', error)
        throw new Error(error.message)
      }
      
      // Recargar memoriales para obtener los datos actualizados
      await loadMemorials()
      return data
    } catch (err) {
      console.error('Error in editMemorial:', err)
      throw err
    }
  }

  const removeMemorial = async (memorialId) => {
    try {
      const { data, error } = await deleteMemorial(memorialId)
      
      if (error) {
        console.error('Error deleting memorial:', error)
        throw new Error(error.message)
      }
      
      // Recargar memoriales para obtener los datos actualizados
      await loadMemorials()
      return data
    } catch (err) {
      console.error('Error in removeMemorial:', err)
      throw err
    }
  }

  const addFlowerToMemorial = async (memorialId, flower) => {
    try {
      const { data, error } = await addFlower({
        memorial_id: memorialId,
        ...flower
      })
      
      if (error) {
        console.error('Error adding flower:', error)
        throw new Error(error.message)
      }
      
      // Actualizar el memorial localmente
      setMemorials(prev => prev.map(mem => 
        mem.id === memorialId 
          ? { ...mem, flowers: [...(mem.flowers || []), data] }
          : mem
      ))
      
      return data
    } catch (err) {
      console.error('Error in addFlowerToMemorial:', err)
      throw err
    }
  }

  const updateMemorialLikes = useCallback((memorialId, newLikes) => {
    setMemorials(prev => prev.map(mem => 
      mem.id === memorialId 
        ? { ...mem, likes: newLikes }
        : mem
    ))
    
    // También actualizar el memorial seleccionado si es el mismo
    setSelectedMemorial(prev => {
      if (prev && prev.id === memorialId) {
        return { ...prev, likes: newLikes }
      }
      return prev
    })
  }, []) // Removemos selectedMemorial de las dependencias

  const loadMemorialLikes = useCallback(async (memorialId) => {
    try {
      const { data: likes, error } = await getLikes(memorialId)
      if (!error && likes) {
        updateMemorialLikes(memorialId, likes)
        return likes
      }
      return []
    } catch (err) {
      console.error('Error loading memorial likes:', err)
      return []
    }
  }, [updateMemorialLikes])

  const getMemorialById = (id) => {
    return memorials.find(mem => mem.id === id)
  }

  const value = {
    memorials,
    selectedMemorial,
    setSelectedMemorial,
    loading,
    error,
    addMemorial,
    editMemorial,
    removeMemorial,
    addFlower: addFlowerToMemorial,
    updateMemorialLikes,
    loadMemorialLikes,
    getMemorialById,
    loadMemorials
  }

  return (
    <MemorialContext.Provider value={value}>
      {children}
    </MemorialContext.Provider>
  )
}