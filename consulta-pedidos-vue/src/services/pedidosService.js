import axios from 'axios'

const API_BASE_URL = 'http://108.60.201.12/WebApiLicitacionesCaasim/api'

// Configuración básica de axios
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

// Variable para almacenar el token
let authToken = null

// Interceptor para agregar el token a todas las requests
apiClient.interceptors.request.use(async (config) => {
  // Si no tenemos token, intentar obtenerlo
  if (!authToken) {
    authToken = await getAuthToken()
  }
  
  // Agregar token si está disponible
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`
  }
  
  return config
}, (error) => {
  return Promise.reject(error)
})

// Interceptor para manejar errores 401 (token expirado)
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && authToken) {
      // Token expirado, intentar renovarlo
      authToken = null
      const newToken = await getAuthToken()
      if (newToken) {
        authToken = newToken
        // Reintentar la request original
        error.config.headers.Authorization = `Bearer ${authToken}`
        return apiClient.request(error.config)
      }
    }
    return Promise.reject(error)
  }
)

// Función para obtener token de autenticación si es necesario
export const getAuthToken = async () => {
  try {
    console.log('Obteniendo token de autenticación...')
    const response = await axios.post(`${API_BASE_URL}/../oauth/token`, 
      new URLSearchParams({
        grant_type: 'password',
        username: 'admin',
        password: 'admin'
      }), {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        timeout: 10000
      }
    )
    
    if (response.data && response.data.access_token) {
      console.log('Token obtenido exitosamente')
      return response.data.access_token
    } else {
      console.warn('Respuesta sin token:', response.data)
      return null
    }
  } catch (error) {
    console.warn('Error obteniendo token:', error.response?.status || error.message)
    return null
  }
}

// Función principal para obtener pedidos
export const getPedidos = async (filters = {}) => {
  try {
    console.log('🔍 Obteniendo pedidos con filtros:', filters)
    
    // Construir parámetros de consulta
    const params = new URLSearchParams({
      startRowIndex: filters.page || 1,
      maximumRows: filters.pageSize || 25,
      OrderBy: 'pedido.id_pedido ASC'
    })

    // Agregar filtros WHERE si existen
    const whereConditions = []
    
    if (filters.year) {
      whereConditions.push(`YEAR(pedido.fecha_pedido)=${filters.year}`)
    }
    
    if (filters.folio) {
      whereConditions.push(`pedido.folio LIKE '%${filters.folio}%'`)
    }
    
    if (filters.estado) {
      whereConditions.push(`pedido.estado='${filters.estado}'`)
    }
    
    if (filters.proveedor) {
      whereConditions.push(`pedido.proveedor LIKE '%${filters.proveedor}%'`)
    }
    
    if (filters.fechaInicio) {
      whereConditions.push(`pedido.fecha_pedido >= '${filters.fechaInicio}'`)
    }
    
    if (filters.fechaFin) {
      whereConditions.push(`pedido.fecha_pedido <= '${filters.fechaFin}'`)
    }

    if (whereConditions.length > 0) {
      params.append('Where', whereConditions.join(' AND '))
    }

    const url = `/pedido/ListaSelAll?${params.toString()}`
    console.log('📡 URL de request:', url)

    const response = await apiClient.get(url)
    console.log('✅ Respuesta exitosa de la API:', response.data)
    
    // La API puede devolver un objeto con estructura {pedidos: [...], RowCount: number}
    // o directamente un array
    let pedidosData = []
    
    if (Array.isArray(response.data)) {
      pedidosData = response.data
    } else if (response.data && Array.isArray(response.data.pedidos)) {
      pedidosData = response.data.pedidos
    } else if (response.data && response.data.data && Array.isArray(response.data.data)) {
      pedidosData = response.data.data
    }
    
    return {
      success: true,
      data: pedidosData,
      total: response.data?.RowCount || pedidosData.length
    }
  } catch (error) {
    console.warn('⚠️ API no disponible, usando datos de ejemplo:', error.response?.status || error.message)
    
    // Datos de fallback simulados basados en el HTML de referencia
    const mockData = [
      {
        id_pedido: 1,
        folio: "PED-2024-001",
        partida: "001",
        fecha_pedido: "2024-01-15",
        tipo: "NORMAL",
        iniciales: "JGH",
        proveedor: "Distribuidora Industrial del Centro S.A. de C.V.",
        rfc: "DIC850315ABC",
        clave_presupuestal: "2110",
        nombre_partida: "Materiales de Administración, Emisión de Documentos y Artículos Oficiales",
        cantidad: 50,
        cantidad_surtida: 50,
        precio: 125.50,
        unidad: "PZA",
        observaciones: "Entrega completa en tiempo",
        descripcion: "Papel bond tamaño carta 75gr, resma de 500 hojas",
        estado: "COMPLETO",
        contacto: "Ing. Roberto Sánchez",
        telefono: "771-123-4567",
        email: "ventas@dic.com.mx"
      },
      {
        id_pedido: 2,
        folio: "PED-2024-002",
        partida: "002",
        fecha_pedido: "2024-01-18",
        tipo: "URGENTE",
        iniciales: "MRL",
        proveedor: "Suministros Técnicos Hidalgo S.A. de C.V.",
        rfc: "STH920428DEF",
        clave_presupuestal: "2150",
        nombre_partida: "Material Eléctrico y Electrónico",
        cantidad: 25,
        cantidad_surtida: 20,
        precio: 850.00,
        unidad: "PZA",
        observaciones: "Pendiente entrega de 5 unidades",
        descripcion: "Computadora de escritorio Core i5, 8GB RAM, 1TB HDD",
        estado: "PARCIAL",
        contacto: "Lic. Ana María Torres",
        telefono: "771-234-5678",
        email: "compras@sth.com.mx"
      },
      {
        id_pedido: 3,
        folio: "PED-2024-003",
        partida: "003",
        fecha_pedido: "2024-01-22",
        tipo: "PROGRAMADO",
        iniciales: "CAM",
        proveedor: "Comercializadora de Equipos Gubernamentales",
        rfc: "CEG780912GHI",
        clave_presupuestal: "2120",
        nombre_partida: "Materiales y Artículos de Construcción y de Reparación",
        cantidad: 100,
        cantidad_surtida: 0,
        precio: 45.75,
        unidad: "M2",
        observaciones: "En proceso de fabricación",
        descripcion: "Pintura vinílica blanca para interiores, cubeta de 19 litros",
        estado: "PENDIENTE",
        contacto: "Arq. Fernando López",
        telefono: "771-345-6789",
        email: "proyectos@ceg.gob.mx"
      },
      {
        id_pedido: 4,
        folio: "PED-2024-004",
        partida: "004",
        fecha_pedido: "2024-02-05",
        tipo: "NORMAL",
        iniciales: "LPV",
        proveedor: "Papelería y Suministros Oficina Total",
        rfc: "PSO650203JKL",
        clave_presupuestal: "2170",
        nombre_partida: "Materiales y Útiles de Impresión y Reproducción",
        cantidad: 200,
        cantidad_surtida: 200,
        precio: 15.25,
        unidad: "PZA",
        observaciones: "Entrega satisfactoria",
        descripcion: "Tóner para impresora láser HP LaserJet Pro M404dn",
        estado: "COMPLETO",
        contacto: "Sr. Miguel Hernández",
        telefono: "771-456-7890",
        email: "ventas@psot.com"
      },
      {
        id_pedido: 5,
        folio: "PED-2024-005",
        partida: "005",
        fecha_pedido: "2024-02-12",
        tipo: "ESPECIAL",
        iniciales: "RMC",
        proveedor: "Constructora y Servicios Múltiples del Estado",
        rfc: "CSM890715MNO",
        clave_presupuestal: "2140",
        nombre_partida: "Materiales y Artículos Metálicos",
        cantidad: 75,
        cantidad_surtida: 75,
        precio: 320.80,
        unidad: "KG",
        observaciones: "Material certificado entregado",
        descripcion: "Varilla corrugada #4 de 12 metros para construcción",
        estado: "COMPLETO",
        contacto: "Ing. Patricia Ruiz",
        telefono: "771-567-8901",
        email: "construccion@csme.gob.mx"
      },
      {
        id_pedido: 6,
        folio: "PED-2024-006",
        partida: "006",
        fecha_pedido: "2024-02-20",
        tipo: "NORMAL",
        iniciales: "JGH",
        proveedor: "Distribuidora Industrial del Centro S.A. de C.V.",
        rfc: "DIC850315ABC",
        clave_presupuestal: "2160",
        nombre_partida: "Material de Limpieza",
        cantidad: 150,
        cantidad_surtida: 120,
        precio: 28.90,
        unidad: "LT",
        observaciones: "Falta surtir 30 litros",
        descripcion: "Detergente líquido biodegradable para limpieza general",
        estado: "PARCIAL",
        contacto: "Ing. Roberto Sánchez",
        telefono: "771-123-4567",
        email: "ventas@dic.com.mx"
      },
      {
        id_pedido: 7,
        folio: "PED-2024-007",
        partida: "007",
        fecha_pedido: "2024-03-01",
        tipo: "URGENTE",
        iniciales: "MRL",
        proveedor: "Suministros Técnicos Hidalgo S.A. de C.V.",
        rfc: "STH920428DEF",
        clave_presupuestal: "2110",
        nombre_partida: "Materiales de Administración, Emisión de Documentos y Artículos Oficiales",
        cantidad: 80,
        cantidad_surtida: 0,
        precio: 95.60,
        unidad: "PZA",
        observaciones: "Pedido en proceso de autorización",
        descripcion: "Archivero metálico de 4 gavetas con cerradura",
        estado: "PENDIENTE",
        contacto: "Lic. Ana María Torres",
        telefono: "771-234-5678",
        email: "compras@sth.com.mx"
      },
      {
        id_pedido: 8,
        folio: "PED-2024-008",
        partida: "008",
        fecha_pedido: "2024-03-08",
        tipo: "PROGRAMADO",
        iniciales: "CAM",
        proveedor: "Comercializadora de Equipos Gubernamentales",
        rfc: "CEG780912GHI",
        clave_presupuestal: "2150",
        nombre_partida: "Material Eléctrico y Electrónico",
        cantidad: 30,
        cantidad_surtida: 30,
        precio: 1250.00,
        unidad: "PZA",
        observaciones: "Instalación incluida completada",
        descripcion: "Proyector multimedia 3500 lúmenes con accesorios",
        estado: "COMPLETO",
        contacto: "Arq. Fernando López",
        telefono: "771-345-6789",
        email: "proyectos@ceg.gob.mx"
      }
    ]

    // Aplicar filtros a los datos de ejemplo
    let filteredData = mockData

    // Filtrar por año si se especifica
    if (filters.year) {
      filteredData = filteredData.filter(item => {
        const year = new Date(item.fecha_pedido).getFullYear().toString()
        return year === filters.year
      })
    }

    // Filtrar por folio si se especifica
    if (filters.folio) {
      filteredData = filteredData.filter(item => 
        item.folio.toLowerCase().includes(filters.folio.toLowerCase())
      )
    }

    // Filtrar por estado si se especifica
    if (filters.estado) {
      filteredData = filteredData.filter(item => item.estado === filters.estado)
    }

    // Filtrar por proveedor si se especifica
    if (filters.proveedor) {
      filteredData = filteredData.filter(item => 
        item.proveedor.toLowerCase().includes(filters.proveedor.toLowerCase())
      )
    }

    // Filtrar por tipo si se especifica
    if (filters.tipo) {
      filteredData = filteredData.filter(item => item.tipo === filters.tipo)
    }

    return {
      success: false,
      data: filteredData,
      total: filteredData.length,
      error: error.message
    }
  }
}

// Función para obtener estados disponibles
export const getEstados = async () => {
  try {
    // Intentar primero el endpoint específico
    const response = await apiClient.get('/cat_estado_pedido/ListaSelAll')
    return {
      success: true,
      data: response.data || []
    }
  } catch (error) {
    console.warn('Endpoint de estados no disponible, usando datos predeterminados:', error.message)
    // Devolver estados predeterminados sin mostrar error en consola
    return {
      success: false,
      data: [
        { id_estado_pedido: 1, descripcion: 'COMPLETO' },
        { id_estado_pedido: 2, descripcion: 'PENDIENTE' },
        { id_estado_pedido: 3, descripcion: 'PARCIAL' }
      ]
    }
  }
}

// Función para obtener proveedores
export const getProveedores = async () => {
  try {
    // Intentar primero el endpoint específico
    const response = await apiClient.get('/proveedor/ListaSelAll')
    return {
      success: true,
      data: response.data || []
    }
  } catch (error) {
    console.warn('Endpoint de proveedores no disponible, usando datos predeterminados:', error.message)
    // Devolver proveedores predeterminados sin mostrar error en consola
    return {
      success: false,
      data: [
        { id: 'PROV001', nombre: 'Distribuidora Industrial del Centro S.A. de C.V.' },
        { id: 'PROV002', nombre: 'Suministros Técnicos Hidalgo S.A. de C.V.' },
        { id: 'PROV003', nombre: 'Comercializadora de Equipos Gubernamentales' },
        { id: 'PROV004', nombre: 'Papelería y Suministros Oficina Total' },
        { id: 'PROV005', nombre: 'Constructora y Servicios Múltiples del Estado' }
      ]
    }
  }
}

export default {
  getPedidos,
  getEstados,
  getProveedores,
  getAuthToken
}

// Función para testear la conexión a la API
export const testConnection = async () => {
  try {
    console.log('🔍 Probando conexión a la API...')
    
    // Intentar obtener token
    const token = await getAuthToken()
    if (!token) {
      console.log('❌ No se pudo obtener token de autenticación')
      return { success: false, error: 'No se pudo autenticar' }
    }
    
    console.log('✅ Token obtenido, probando endpoint de pedidos...')
    
    // Intentar hacer una request con el token
    const response = await apiClient.get('/pedido/ListaSelAll?startRowIndex=1&maximumRows=5')
    console.log('✅ Conexión exitosa a la API', response.data)
    
    return { success: true, data: response.data }
  } catch (error) {
    console.log('❌ Error en conexión:', error.response?.status || error.message)
    return { success: false, error: error.message }
  }
}

// Función para depuración - llamar desde consola del navegador
window.testAPI = testConnection

// Función específica para debugear token
export const debugToken = async () => {
  try {
    console.log('🔐 Debug de autenticación...')
    
    // Crear cliente temporal sin interceptors
    const tempClient = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000
    })
    
    console.log('1. Intentando obtener token...')
    const tokenResponse = await tempClient.post('/Authorization/Token', {
      Usuario: API_CREDENTIALS.username,
      Password: API_CREDENTIALS.password
    })
    
    console.log('2. Respuesta del token:', tokenResponse.status)
    console.log('3. Datos del token:', tokenResponse.data)
    
    if (tokenResponse.data?.access_token) {
      console.log('✅ Token obtenido exitosamente')
      console.log('Token length:', tokenResponse.data.access_token.length)
      
      // Test con el token
      console.log('4. Probando con el token...')
      const testResponse = await tempClient.get('/pedido/ListaSelAll?startRowIndex=1&maximumRows=5', {
        headers: {
          'Authorization': `Bearer ${tokenResponse.data.access_token}`,
          'Content-Type': 'application/json'
        }
      })
      
      console.log('✅ Request con token exitoso:', testResponse.status)
      return { success: true, token: tokenResponse.data.access_token }
    } else {
      console.error('❌ No se recibió access_token en la respuesta')
      return { success: false, error: 'No access_token in response' }
    }
  } catch (error) {
    console.error('❌ Error en debug de token:', error.response?.status, error.response?.data || error.message)
    return { success: false, error: error.message }
  }
}

// Funciones disponibles en la consola del navegador
window.testAPI = testConnection
window.debugToken = debugToken