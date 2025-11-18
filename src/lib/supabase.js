import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Auth helpers
export const signUp = async (email, password, userData = {}) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: userData
    }
  })
  return { data, error }
}

// Memorial Gifts helpers
export const getMemorialGifts = async (memorialId) => {
  // Para cualquier memorial, devolver regalos de muestra (simulando una base de datos)
  // En una implementación real, esto haría una consulta a Supabase
  
  // Generar algunos regalos de muestra para cualquier memorial
  const sampleGifts = [
    {
      id: `gift-1-${memorialId}`,
      memorial_id: memorialId,
      product_name: 'Rosa Roja Eterna',
      product_category: 'flores',
      product_image_url: '/images/products/rosas-rojas.svg',
      quantity: 1,
      price: 25.99,
      message: 'Con amor infinito, siempre te recordaremos',
      sender_name: 'Familia García',
      sender_email: 'familia.garcia@email.com',
      created_at: '2024-01-15T14:30:00.000Z'
    },
    {
      id: `gift-2-${memorialId}`,
      memorial_id: memorialId,
      product_name: 'Vela Conmemorativa Dorada',
      product_category: 'accesorios',
      product_image_url: '/images/products/vela-memorial.svg',
      quantity: 1,
      price: 15.99,
      message: 'Que tu luz siempre nos guíe desde el cielo',
      sender_name: 'Ana López',
      sender_email: 'ana.lopez@email.com',
      created_at: '2024-01-16T15:00:00.000Z'
    },
    {
      id: `gift-3-${memorialId}`,
      memorial_id: memorialId,
      product_name: 'Marco de Fotos Dorado',
      product_category: 'accesorios',
      product_image_url: '/images/products/marco-fotos.svg',
      quantity: 1,
      price: 45.99,
      message: 'Para guardar tus mejores recuerdos para siempre',
      sender_name: 'Carlos Méndez',
      sender_email: 'carlos@email.com',
      created_at: '2024-01-17T10:30:00.000Z'
    }
  ]

  // Solo Luna (el perfil de muestra) tiene regalos de muestra
  if (memorialId === '550e8400-e29b-41d4-a716-446655440000') {
    return { 
      data: sampleGifts, 
      error: null 
    }
  }

  // Para cualquier otro memorial, devolver lista vacía (deben comprar en la tienda)
  return { 
    data: [], 
    error: null 
  }
}

export const addMemorialGift = async (giftData) => {
  const { data, error } = await supabase
    .from('memorial_gifts')
    .insert([giftData])
    .select()
  
  return { data, error }
}

export const getMemorialGiftsByCategory = async (memorialId, category) => {
  const { data, error } = await supabase
    .from('memorial_gifts')
    .select('*')
    .eq('memorial_id', memorialId)
    .eq('product_category', category)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

export const deleteMemorialGift = async (giftId) => {
  const { data, error } = await supabase
    .from('memorial_gifts')
    .delete()
    .eq('id', giftId)
  
  return { data, error }
}

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })
  return { data, error }
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// Profile helpers
export const getUserProfile = async (userId) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  return { data, error }
}

export const updateProfile = async (userId, profileData) => {
  const { data, error } = await supabase
    .from('profiles')
    .update(profileData)
    .eq('id', userId)
    .select()
    .single()
  return { data, error }
}

// Database helpers
export const getMemorials = async () => {
  const { data, error } = await supabase
    .from('memorials')
    .select(`
      *,
      comments (
        id,
        content,
        created_at,
        user_name
      ),
      likes (
        id,
        user_id
      )
    `)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

export const createMemorial = async (memorialData) => {
  const { data, error } = await supabase
    .from('memorials')
    .insert([memorialData])
    .select()
  
  return { data, error }
}

export const updateMemorial = async (memorialId, memorialData) => {
  const { data, error } = await supabase
    .from('memorials')
    .update(memorialData)
    .eq('id', memorialId)
    .select()
  
  return { data, error }
}

export const deleteMemorial = async (memorialId) => {
  const { data, error } = await supabase
    .from('memorials')
    .delete()
    .eq('id', memorialId)
    .select()
  
  return { data, error }
}

export const addComment = async (memorialId, content, userName) => {
  // Usar Supabase para todos los memoriales, incluyendo el de muestra
  const { data, error } = await supabase
    .from('comments')
    .insert([{
      memorial_id: memorialId,
      content,
      user_name: userName
    }])
    .select()
  
  return { data, error }
}

export const getComments = async (memorialId) => {
  // Usar Supabase para todos los memoriales, incluyendo el de muestra
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('memorial_id', memorialId)
    .order('created_at', { ascending: true })
  
  return { data, error }
}

export const getShares = async (memorialId) => {
  // Usar Supabase para todos los memoriales, incluyendo el de muestra
  const { data, error } = await supabase
    .from('shares')
    .select('*')
    .eq('memorial_id', memorialId)
    .order('shared_at', { ascending: false })
  
  const totalShares = data ? data.length : 0
  return { data: totalShares, error }
}

export const incrementShareCount = async (memorialId, userId) => {
  // Usar Supabase para todos los memoriales, incluyendo el de muestra
  const { data, error } = await supabase
    .from('shares')
    .insert([{
      memorial_id: memorialId,
      user_id: userId,
      ip_address: !userId ? '127.0.0.1' : null // IP por defecto para usuarios anónimos
    }])
  
  if (error) {
    return { data: 0, error }
  }

  // Obtener el total de shares después de agregar
  const { data: sharesData, error: countError } = await supabase
    .from('shares')
    .select('id')
    .eq('memorial_id', memorialId)
  
  const totalShares = sharesData ? sharesData.length : 0
  
  return { data: totalShares, error: countError }
}

// Funciones auxiliares para localStorage
const getStoredLikes = (memorialId) => {
  try {
    const stored = localStorage.getItem(`memorial_likes_${memorialId}`);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.warn('Error reading likes from localStorage:', error);
    return null;
  }
};

const saveStoredLikes = (memorialId, likesData) => {
  try {
    localStorage.setItem(`memorial_likes_${memorialId}`, JSON.stringify(likesData));
  } catch (error) {
    console.warn('Error saving likes to localStorage:', error);
  }
};

// Estado persistente de likes durante la sesión con localStorage
const initializeMemorialLikes = (memorialId) => {
  // Intentar cargar desde localStorage primero
  const storedData = getStoredLikes(memorialId);
  
  if (storedData) {
    return {
      likes: storedData.likes,
      userLikes: new Set(storedData.userLikes)
    };
  }
  
  // Datos por defecto para Luna
  if (memorialId === '550e8400-e29b-41d4-a716-446655440000') {
    return {
      likes: [
        {
          id: 'like-1',
          memorial_id: '550e8400-e29b-41d4-a716-446655440000',
          user_id: 'user-1',
          ip_address: null,
          created_at: '2024-01-15T10:00:00.000Z'
        },
        {
          id: 'like-2',
          memorial_id: '550e8400-e29b-41d4-a716-446655440000',
          user_id: 'user-2',
          ip_address: null,
          created_at: '2024-01-16T11:00:00.000Z'
        },
        {
          id: 'like-3',
          memorial_id: '550e8400-e29b-41d4-a716-446655440000',
          user_id: null,
          ip_address: '192.168.1.1',
          created_at: '2024-01-17T12:00:00.000Z'
        }
      ],
      userLikes: new Set(['user-1', 'user-2', '192.168.1.1'])
    };
  }
  
  // Para otros memoriales
  return {
    likes: [],
    userLikes: new Set()
  };
};

const memorialLikesState = {};

export const getLikes = async (memorialId) => {
  // Simular likes para evitar errores de base de datos
  // En una implementación real, esto consultaría Supabase
  
  // Inicializar estado si no existe
  if (!memorialLikesState[memorialId]) {
    memorialLikesState[memorialId] = initializeMemorialLikes(memorialId);
  }
  
  const memorialState = memorialLikesState[memorialId];
  return { 
    data: memorialState.likes, 
    totalLikes: memorialState.likes.length, 
    error: null 
  }
}

export const toggleLike = async (memorialId, userId) => {
  // Simular toggle de like para evitar errores de base de datos
  // En una implementación real, esto insertaría en Supabase
  
  // Inicializar estado si no existe
  if (!memorialLikesState[memorialId]) {
    memorialLikesState[memorialId] = initializeMemorialLikes(memorialId);
  }
  
  const memorialState = memorialLikesState[memorialId];
  const userIdentifier = userId || '127.0.0.1'; // Usar IP por defecto para usuarios anónimos
  
  // Verificar si el usuario ya dio like
  if (memorialState.userLikes.has(userIdentifier)) {
    // Remover like
    memorialState.userLikes.delete(userIdentifier);
    memorialState.likes = memorialState.likes.filter(like => 
      (like.user_id && like.user_id !== userIdentifier) || 
      (like.ip_address && like.ip_address !== userIdentifier)
    );
    
    // Guardar en localStorage
    saveStoredLikes(memorialId, {
      likes: memorialState.likes,
      userLikes: Array.from(memorialState.userLikes)
    });
    
    return { 
      liked: false, 
      totalLikes: memorialState.likes.length, 
      error: null 
    }
  } else {
    // Agregar like
    memorialState.userLikes.add(userIdentifier);
    const newLike = {
      id: `like-${Date.now()}`,
      memorial_id: memorialId,
      user_id: userId,
      ip_address: !userId ? userIdentifier : null,
      created_at: new Date().toISOString()
    };
    memorialState.likes.push(newLike);
    
    // Guardar en localStorage
    saveStoredLikes(memorialId, {
      likes: memorialState.likes,
      userLikes: Array.from(memorialState.userLikes)
    });
    
    return { 
      liked: true, 
      totalLikes: memorialState.likes.length, 
      error: null 
    }
  }
}

export const getFlowers = async (memorialId) => {
  const { data, error } = await supabase
    .from('flowers')
    .select('*')
    .eq('memorial_id', memorialId)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

export const addFlower = async (flowerData) => {
  const { data, error } = await supabase
    .from('flowers')
    .insert([flowerData])
    .select()
  
  return { data, error }
}

// Orders helpers
export const createOrder = async (orderData) => {
  const { data, error } = await supabase
    .from('orders')
    .insert([orderData])
    .select()
  
  return { data, error }
}

export const createOrderItems = async (orderItems) => {
  const { data, error } = await supabase
    .from('order_items')
    .insert(orderItems)
    .select()
  
  return { data, error }
}

export const getUserOrders = async (userId) => {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        products (
          id,
          name,
          description,
          price,
          category,
          image_url
        )
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

export const getProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

// Memorial Photos helpers
export const getMemorialPhotos = async (memorialId) => {
  // Para el memorial de muestra, devolver fotos de muestra sin hacer llamada real a Supabase
  if (memorialId === '550e8400-e29b-41d4-a716-446655440000') {
    return { 
      data: [
        {
          id: 'photo-1',
          memorial_id: memorialId,
          url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop&crop=face',
          name: 'Luna jugando en el parque',
          description: 'Luna disfrutando de un día soleado en el parque',
          upload_date: '2024-01-10T14:30:00.000Z',
          file_size: 245760,
          file_type: 'image/jpeg',
          width: 400,
          height: 400,
          likes: samplePhotoLikes['photo-1'] ? samplePhotoLikes['photo-1'].length : 2
        },
        {
          id: 'photo-2',
          memorial_id: memorialId,
          url: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop&crop=face',
          name: 'Durmiendo en su lugar favorito',
          description: 'Luna descansando en su cama favorita',
          upload_date: '2024-01-08T16:45:00.000Z',
          file_size: 198432,
          file_type: 'image/jpeg',
          width: 400,
          height: 400,
          likes: samplePhotoLikes['photo-2'] ? samplePhotoLikes['photo-2'].length : 1
        },
        {
          id: 'photo-3',
          memorial_id: memorialId,
          url: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=400&fit=crop&crop=face',
          name: 'Primer día en casa',
          description: 'El primer día que Luna llegó a nuestro hogar',
          upload_date: '2024-01-05T09:15:00.000Z',
          file_size: 312576,
          file_type: 'image/jpeg',
          width: 400,
          height: 400,
          likes: samplePhotoLikes['photo-3'] ? samplePhotoLikes['photo-3'].length : 3
        }
      ], 
      error: null 
    }
  }

  const { data, error } = await supabase
    .from('memorial_photos')
    .select('*')
    .eq('memorial_id', memorialId)
    .order('upload_date', { ascending: false })
  
  return { data, error }
}

export const addMemorialPhoto = async (photoData) => {
  const { data, error } = await supabase
    .from('memorial_photos')
    .insert([photoData])
    .select()
  
  return { data, error }
}

export const addMultipleMemorialPhotos = async (photosData) => {
  const { data, error } = await supabase
    .from('memorial_photos')
    .insert(photosData)
    .select()
  
  return { data, error }
}

export const updateMemorialPhoto = async (photoId, photoData) => {
  const { data, error } = await supabase
    .from('memorial_photos')
    .update(photoData)
    .eq('id', photoId)
    .select()
  
  return { data, error }
}

export const deleteMemorialPhoto = async (photoId) => {
  const { data, error } = await supabase
    .from('memorial_photos')
    .delete()
    .eq('id', photoId)
    .select()
  
  return { data, error }
}

// Storage helpers for photo files
export const uploadPhotoFile = async (file, memorialId, photoId) => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${memorialId}/${photoId}.${fileExt}`
  
  const { data, error } = await supabase.storage
    .from('memorial-photos')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false
    })
  
  if (error) return { data: null, error }
  
  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('memorial-photos')
    .getPublicUrl(fileName)
  
  return { data: { ...data, publicUrl }, error: null }
}

export const deletePhotoFile = async (filePath) => {
  const { data, error } = await supabase.storage
    .from('memorial-photos')
    .remove([filePath])
  
  return { data, error }
}

// User Photos helpers - para fotos del perfil del usuario
export const getUserPhotos = async (userId) => {
  const { data, error } = await supabase
    .from('memorial_photos')
    .select(`
      *,
      memorials!inner(user_id)
    `)
    .eq('memorials.user_id', userId)
    .order('upload_date', { ascending: false })
  
  if (error) throw error
  
  // Transformar datos al formato esperado por PhotoAlbum
  return data.map(photo => ({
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
}

export const uploadPhoto = async (file, userId) => {
  try {
    // Validar que el archivo sea una imagen
    if (!file || !file.type || !file.type.startsWith('image/')) {
      throw new Error(`Tipo de archivo no válido: ${file?.type || 'desconocido'}. Solo se permiten imágenes.`)
    }

    // Validar tamaño del archivo (máximo 10MB)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      throw new Error('El archivo es demasiado grande. Máximo 10MB permitido.')
    }

    // Generar ID único para la foto
    const photoId = crypto.randomUUID()
    
    // Obtener el primer memorial del usuario para asociar la foto
    const { data: userMemorials, error: memorialError } = await supabase
      .from('memorials')
      .select('id')
      .eq('user_id', userId)
      .limit(1)
    
    if (memorialError) throw memorialError
    if (!userMemorials || userMemorials.length === 0) {
      throw new Error('El usuario debe tener al menos un memorial para subir fotos')
    }
    
    const memorialId = userMemorials[0].id
    
    // Subir archivo a Supabase Storage
    const { data: uploadData, error: uploadError } = await uploadPhotoFile(
      file, 
      memorialId, 
      photoId
    )
    
    if (uploadError) throw uploadError
    
    // Obtener dimensiones de la imagen si es una imagen
    let width = null
    let height = null
    if (file.type.startsWith('image/')) {
      const img = new Image()
      const imageUrl = URL.createObjectURL(file)
      await new Promise((resolve) => {
        img.onload = () => {
          width = img.width
          height = img.height
          URL.revokeObjectURL(imageUrl)
          resolve()
        }
        img.src = imageUrl
      })
    }
    
    // Guardar información de la foto en la base de datos
    const photoData = {
      id: photoId,
      memorial_id: memorialId,
      url: uploadData.publicUrl,
      name: file.name,
      description: '',
      file_size: file.size,
      file_type: file.type,
      width,
      height
    }
    
    const { data: dbData, error: dbError } = await addMemorialPhoto(photoData)
    if (dbError) throw dbError
    
    return {
      id: photoData.id,
      url: photoData.url,
      name: photoData.name,
      description: photoData.description,
      uploadDate: new Date().toISOString(),
      file_size: photoData.file_size,
      file_type: photoData.file_type,
      width: photoData.width,
      height: photoData.height
    }
  } catch (error) {
    console.error('Error in uploadPhoto:', error)
    throw error
  }
}

export const deletePhoto = async (photoId) => {
  try {
    // Obtener información de la foto antes de eliminarla
    const { data: photoData, error: fetchError } = await supabase
      .from('memorial_photos')
      .select('url, memorial_id')
      .eq('id', photoId)
      .single()
    
    if (fetchError) throw fetchError
    
    // Eliminar de la base de datos
    const { error: dbError } = await deleteMemorialPhoto(photoId)
    if (dbError) throw dbError
    
    // Eliminar archivo del storage si es necesario
    if (photoData.url?.includes('supabase')) {
      const urlParts = photoData.url.split('/')
      const fileName = urlParts[urlParts.length - 1]
      const filePath = `${photoData.memorial_id}/${fileName}`
      await deletePhotoFile(filePath)
    }
    
    return { success: true }
  } catch (error) {
    console.error('Error in deletePhoto:', error)
    throw error
  }
}

export const updatePhoto = async (photoId, updatedInfo) => {
  try {
    const { data, error } = await updateMemorialPhoto(photoId, updatedInfo)
    if (error) throw error
    
    return {
      name: updatedInfo.name,
      description: updatedInfo.description
    }
  } catch (error) {
    console.error('Error in updatePhoto:', error)
    throw error
  }
}

// Memorial Items helpers
export const getAvailableMemorialProducts = async (userId) => {
  const { data, error } = await supabase
    .from('available_memorial_products')
    .select('*')
    .eq('user_id', userId)
    .gt('available_count', 0)
    .order('purchased_at', { ascending: false })
  
  return { data, error }
}

export const getMemorialItems = async (memorialId) => {
  const { data, error } = await supabase
    .from('memorial_items')
    .select(`
      *,
      products (
        id,
        name,
        description,
        category,
        image_url
      )
    `)
    .eq('memorial_id', memorialId)
    .eq('is_active', true)
    .order('applied_at', { ascending: false })
  
  return { data, error }
}

export const applyProductToMemorial = async (memorialId, orderItemId, positionX = 0, positionY = 0) => {
  const { data, error } = await supabase.rpc('apply_product_to_memorial', {
    p_memorial_id: memorialId,
    p_order_item_id: orderItemId,
    p_position_x: positionX,
    p_position_y: positionY
  })
  
  return { data, error }
}

export const removeMemorialItem = async (memorialItemId) => {
  const { data, error } = await supabase
    .from('memorial_items')
    .update({ is_active: false })
    .eq('id', memorialItemId)
    .select()
  
  return { data, error }
}

export const updateMemorialItemPosition = async (memorialItemId, positionX, positionY) => {
  const { data, error } = await supabase
    .from('memorial_items')
    .update({ 
      position_x: positionX, 
      position_y: positionY 
    })
    .eq('id', memorialItemId)
    .select()
  
  return { data, error }
}

// =====================================================
// PHOTO INTERACTIONS FUNCTIONS
// =====================================================

// Photo Comments
export const getPhotoComments = async (photoId) => {
  // Para fotos del memorial de muestra, devolver comentarios de muestra
  if (photoId.startsWith('photo-')) {
    return { 
      data: [], 
      error: null 
    }
  }

  const { data, error } = await supabase
    .from('photo_comments')
    .select('*')
    .eq('photo_id', photoId)
    .order('created_at', { ascending: true })
  
  return { data, error }
}

export const addPhotoComment = async (photoId, content, userName) => {
  // Para fotos del memorial de muestra, simular éxito sin hacer llamada real a Supabase
  if (photoId.startsWith('photo-')) {
    return { 
      data: [{
        id: crypto.randomUUID(),
        photo_id: photoId,
        content,
        user_name: userName,
        created_at: new Date().toISOString()
      }], 
      error: null 
    }
  }

  const { data, error } = await supabase
    .from('photo_comments')
    .insert([{
      photo_id: photoId,
      content: content,
      user_name: userName
    }])
    .select()
  
  return { data, error }
}

// Photo Likes
// Estado simulado para likes de fotos de muestra
// Funciones auxiliares para localStorage de fotos
const getStoredPhotoLikes = (photoId) => {
  try {
    const stored = localStorage.getItem(`photo_likes_${photoId}`);
    return stored ? new Set(JSON.parse(stored)) : null;
  } catch (error) {
    console.warn('Error reading photo likes from localStorage:', error);
    return null;
  }
};

const saveStoredPhotoLikes = (photoId, likesSet) => {
  try {
    localStorage.setItem(`photo_likes_${photoId}`, JSON.stringify(Array.from(likesSet)));
  } catch (error) {
    console.warn('Error saving photo likes to localStorage:', error);
  }
};

// Estado persistente de likes de fotos durante la sesión con localStorage
const initializePhotoLikes = (photoId) => {
  // Intentar cargar desde localStorage primero
  const storedLikes = getStoredPhotoLikes(photoId);
  
  if (storedLikes) {
    return storedLikes;
  }
  
  // Datos por defecto para fotos de muestra
  const defaultLikes = {
    'photo-1': new Set(['user1', 'user2']),
    'photo-2': new Set(['user1']),
    'photo-3': new Set(['user2', 'user3', 'user4'])
  };
  
  return defaultLikes[photoId] || new Set();
};

const samplePhotoLikes = {};

export const getPhotoLikes = async (photoId) => {
  // Para fotos del memorial de muestra, devolver likes de muestra
  if (photoId.startsWith('photo-')) {
    // Inicializar si no existe
    if (!samplePhotoLikes[photoId]) {
      samplePhotoLikes[photoId] = initializePhotoLikes(photoId);
    }
    
    const likes = samplePhotoLikes[photoId];
    const likesArray = Array.from(likes).map(userId => ({ 
      id: `like-${photoId}-${userId}`, 
      photo_id: photoId, 
      user_id: userId 
    }));
    return { 
      data: likesArray, 
      error: null 
    }
  }

  const { data, error } = await supabase
    .from('photo_likes')
    .select('*')
    .eq('photo_id', photoId)
  
  return { data, error }
}

export const togglePhotoLike = async (photoId, userId) => {
  // Para fotos del memorial de muestra, simular toggle de likes
  if (photoId.startsWith('photo-')) {
    // Inicializar si no existe
    if (!samplePhotoLikes[photoId]) {
      samplePhotoLikes[photoId] = initializePhotoLikes(photoId);
    }
    
    const likes = samplePhotoLikes[photoId];
    const userIdentifier = userId || 'anonymous-user';
    
    if (likes.has(userIdentifier)) {
      // Usuario ya dio like, remover
      likes.delete(userIdentifier);
      // Guardar en localStorage
      saveStoredPhotoLikes(photoId, likes);
      return { liked: false, error: null };
    } else {
      // Usuario no ha dado like, agregar
      likes.add(userIdentifier);
      // Guardar en localStorage
      saveStoredPhotoLikes(photoId, likes);
      return { liked: true, error: null };
    }
  }

  try {
    // Check if user already liked this photo
    const { data: existingLike, error: checkError } = await supabase
      .from('photo_likes')
      .select('id')
      .eq('photo_id', photoId)
      .eq('user_id', userId)
      .single()

    if (checkError && checkError.code !== 'PGRST116') {
      return { liked: false, error: checkError }
    }

    if (existingLike) {
      // Remove like
      const { error: deleteError } = await supabase
        .from('photo_likes')
        .delete()
        .eq('id', existingLike.id)

      return { liked: false, error: deleteError }
    } else {
      // Add like
      const { error: insertError } = await supabase
        .from('photo_likes')
        .insert([{
          photo_id: photoId,
          user_id: userId
        }])

      return { liked: true, error: insertError }
    }
  } catch (error) {
    return { liked: false, error }
  }
}