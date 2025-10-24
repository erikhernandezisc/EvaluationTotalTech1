<template>
  <div id="app">
    <div class="main-container">
      <!-- Header -->
      <div class="page-header">
        <h1 class="page-title">
          <i class="fas fa-search"></i>
          Consulta de Pedidos
        </h1>
        <p class="page-subtitle">
          Consulte y analice todas las órdenes de pedido de compras con información detallada y filtros avanzados
        </p>
      </div>

      <!-- Filtros -->
      <FiltersComponent
        :filters="filters"
        :estados="estados"
        :proveedores="proveedores"
        :loading="loading"
        @search="buscarPedidos"
        @showAdvancedFilters="mostrarFiltrosAvanzados"
      />

      <!-- Estadísticas -->
      <div class="stats-cards" v-if="pedidos.length > 0 && !loading">
        <div class="stat-card">
          <div class="stat-number">{{ stats.totalPedidos }}</div>
          <div class="stat-label">Total de Pedidos</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">{{ formatCurrency(stats.montoTotal) }}</div>
          <div class="stat-label">Monto Total</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">{{ stats.pedidosCompletos }}</div>
          <div class="stat-label">Pedidos Completos</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">{{ stats.pedidosPendientes }}</div>
          <div class="stat-label">Pedidos Pendientes</div>
        </div>
      </div>

      <!-- Resultados -->
      <div class="results-section">
        <div class="results-header">
          <h3 class="results-title">
            <i class="fas fa-table"></i>
            Resultados de la Consulta
          </h3>
          <div class="export-buttons" v-if="pedidos.length > 0 && !loading">
            <button type="button" class="btn btn-success" @click="exportarExcel">
              <i class="fas fa-file-excel"></i>
              Exportar a Excel
            </button>
            <button type="button" class="btn btn-warning" @click="exportarPDF">
              <i class="fas fa-file-pdf"></i>
              Exportar a PDF
            </button>
            <button type="button" class="btn btn-info" @click="imprimir">
              <i class="fas fa-print"></i>
              Imprimir
            </button>
          </div>
        </div>

        <!-- Mensaje inicial -->
        <div class="alert alert-info" v-if="mostrarMensajeInicial">
          <i class="fas fa-info-circle"></i>
          Seleccione un año y haga clic en "Buscar" para consultar los pedidos.
        </div>

        <!-- Componente de Tabla -->
        <TableComponent
          :pedidos="pedidos"
          :loading="loading"
          :currentPage="currentPage"
          :pageSize="pageSize"
          @showDetail="mostrarDetallePedido"
          @pageChange="cambiarPagina"
          @selectPedido="seleccionarPedido"
        />
      </div>
    </div>

    <!-- Componentes Modal -->
    <AdvancedFiltersComponent
      ref="advancedFiltersModal"
      @applyFilters="aplicarFiltrosAvanzados"
    />

    <DetailComponent
      ref="detailModal"
      :pedido="pedidoSeleccionado"
    />
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue'
import FiltersComponent from './components/FiltersComponent.vue'
import TableComponent from './components/TableComponent.vue'
import AdvancedFiltersComponent from './components/AdvancedFiltersComponent.vue'
import DetailComponent from './components/DetailComponent.vue'
import { getPedidos, getEstados, getProveedores } from './services/pedidosService.js'

export default {
  name: 'App',
  components: {
    FiltersComponent,
    TableComponent,
    AdvancedFiltersComponent,
    DetailComponent
  },
  setup() {
    // Estado reactivo
    const pedidos = ref([])
    const loading = ref(false)
    const estados = ref([])
    const proveedores = ref([])
    const currentPage = ref(1)
    const pageSize = ref(10)
    const pedidoSeleccionado = ref(null)
    const mostrarMensajeInicial = ref(true)
    
    // Filtros
    const filters = reactive({
      year: '2024',
      folio: '',
      proveedor: '',
      clavePresupuestal: '',
      tipo: '',
      fechaInicio: '',
      fechaFin: '',
      estado: ''
    })
    
    const filtrosAvanzados = reactive({})

    // Referencias a los componentes modales
    const advancedFiltersModal = ref(null)
    const detailModal = ref(null)

    // Computed para estadísticas
    const stats = computed(() => {
      const totalPedidos = pedidos.value.length
      const montoTotal = pedidos.value.reduce((sum, pedido) => {
        const cantidad = Number(pedido.cantidad) || 0
        const precio = Number(pedido.precio) || 0
        return sum + (cantidad * precio)
      }, 0)
      
      const pedidosCompletos = pedidos.value.filter(p => p.estado === 'COMPLETO').length
      const pedidosPendientes = pedidos.value.filter(p => p.estado === 'PENDIENTE').length
      
      return {
        totalPedidos,
        montoTotal,
        pedidosCompletos,
        pedidosPendientes
      }
    })

    // Métodos
    const cargarDatosIniciales = async () => {
      try {
        // Cargar estados
        const estadosResponse = await getEstados()
        if (estadosResponse.success) {
          estados.value = estadosResponse.data
        }

        // Cargar proveedores
        const proveedoresResponse = await getProveedores()
        if (proveedoresResponse.success) {
          proveedores.value = proveedoresResponse.data
        }
      } catch (error) {
        console.error('Error cargando datos iniciales:', error)
      }
    }

    const buscarPedidos = async (filtrosBusqueda) => {
      if (!filtrosBusqueda.year) {
        alert('Por favor seleccione un año para realizar la búsqueda.')
        return
      }

      loading.value = true
      mostrarMensajeInicial.value = false
      
      try {
        // Combinar filtros básicos y avanzados
        const filtrosCombinados = { ...filtrosBusqueda, ...filtrosAvanzados }
        
        const response = await getPedidos(filtrosCombinados)
        console.log('🔍 Respuesta de getPedidos:', response)
        console.log('🔍 Tipo de response.data:', typeof response.data, Array.isArray(response.data))
        
        if (response.success) {
          pedidos.value = response.data
          currentPage.value = 1 // Resetear página al buscar
        } else {
          // Usar datos mock si falla la API
          pedidos.value = response.data || []
          if (response.error) {
            console.warn('API no disponible, usando datos de ejemplo:', response.error)
          }
        }
      } catch (error) {
        console.error('Error buscando pedidos:', error)
        pedidos.value = []
      } finally {
        loading.value = false
      }
    }

    const mostrarFiltrosAvanzados = () => {
      if (advancedFiltersModal.value) {
        advancedFiltersModal.value.show()
      }
    }

    const aplicarFiltrosAvanzados = (filtros) => {
      Object.assign(filtrosAvanzados, filtros)
      
      // Re-buscar con los filtros actuales más los avanzados
      if (filters.year) {
        buscarPedidos(filters)
      }
    }

    const mostrarDetallePedido = (pedido) => {
      pedidoSeleccionado.value = pedido
      if (detailModal.value) {
        detailModal.value.show()
      }
    }

    const seleccionarPedido = (pedido) => {
      mostrarDetallePedido(pedido)
    }

    const cambiarPagina = (pagina) => {
      currentPage.value = pagina
    }

    const formatCurrency = (amount) => {
      const value = Number(amount) || 0
      return '$' + value.toLocaleString('es-MX', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    }

    const exportarExcel = () => {
      // Implementación básica de exportación
      const data = pedidos.value.map(pedido => ({
        Folio: pedido.folio || 'N/A',
        Fecha: formatDate(pedido.fecha_pedido),
        Tipo: pedido.tipo || 'N/A',
        Estado: pedido.estado || 'N/A',
        Proveedor: pedido.proveedor || 'N/A',
        Monto: ((Number(pedido.cantidad) || 0) * (Number(pedido.precio) || 0)).toFixed(2)
      }))
      
      // Crear CSV simple
      const csv = convertToCSV(data)
      descargarArchivo(csv, 'pedidos.csv', 'text/csv')
    }

    const exportarPDF = () => {
      alert('Funcionalidad de exportar PDF pendiente de implementación completa')
    }

    const imprimir = () => {
      window.print()
    }

    const convertToCSV = (data) => {
      if (!data.length) return ''
      
      const headers = Object.keys(data[0])
      const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => 
          `"${String(row[header]).replace(/"/g, '""')}"`
        ).join(','))
      ].join('\n')
      
      return csvContent
    }

    const descargarArchivo = (content, filename, contentType) => {
      const blob = new Blob([content], { type: contentType })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    }

    const formatDate = (dateString) => {
      if (!dateString) return 'N/A'
      try {
        const date = new Date(dateString)
        return date.toLocaleDateString('es-MX', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        })
      } catch (error) {
        return 'N/A'
      }
    }

    // Lifecycle
    onMounted(() => {
      cargarDatosIniciales()
    })

    return {
      // Data
      pedidos,
      loading,
      estados,
      proveedores,
      currentPage,
      pageSize,
      pedidoSeleccionado,
      mostrarMensajeInicial,
      filters,
      
      // Computed
      stats,
      
      // Template refs
      advancedFiltersModal,
      detailModal,
      
      // Methods
      buscarPedidos,
      mostrarFiltrosAvanzados,
      aplicarFiltrosAvanzados,
      mostrarDetallePedido,
      seleccionarPedido,
      cambiarPagina,
      formatCurrency,
      exportarExcel,
      exportarPDF,
      imprimir
    }
  }
}
</script>

<style scoped>
.main-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(13, 75, 118, 0.1);
  padding: 30px;
  margin: 20px;
  min-height: calc(100vh - 40px);
}

.page-header {
  background: linear-gradient(135deg, #0D4B76 0%, #1A6B9F 100%);
  color: white;
  padding: 25px;
  border-radius: 12px;
  margin-bottom: 30px;
  box-shadow: 0 4px 15px rgba(13, 75, 118, 0.3);
}

.page-title {
  font-size: 2rem;
  font-weight: 600;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 15px;
}

.page-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 10px 0 0 0;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: linear-gradient(135deg, #0D4B76 0%, #1A6B9F 100%);
  color: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(13, 75, 118, 0.3);
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.9;
}

.results-section {
  background: white;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 15px;
}

.results-title {
  color: #0D4B76;
  font-weight: 600;
  font-size: 1.4rem;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.export-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-success {
  background: linear-gradient(135deg, #27AE60 0%, #2ECC71 100%);
  border: none;
  border-radius: 8px;
  padding: 12px 25px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-warning {
  background: linear-gradient(135deg, #F39C12 0%, #E67E22 100%);
  border: none;
  border-radius: 8px;
  padding: 12px 25px;
  font-weight: 600;
  color: white;
  transition: all 0.3s ease;
}

.btn-info {
  background: linear-gradient(135deg, #3498DB 0%, #2980B9 100%);
  border: none;
  border-radius: 8px;
  padding: 12px 25px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.alert-info {
  background: #CCE5FF;
  border-color: #1A6B9F;
  color: #004085;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .main-container {
    margin: 10px;
    padding: 15px;
  }
  
  .page-title {
    font-size: 1.5rem;
  }
  
  .results-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .export-buttons {
    justify-content: center;
  }
  
  .stats-cards {
    grid-template-columns: 1fr;
  }
}
</style>
