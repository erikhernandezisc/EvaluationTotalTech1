<template>
  <div class="table-container" v-if="!loading && safePedidos.length > 0">
    <table class="table table-striped table-hover">
      <thead>
        <tr>
          <th>Folio</th>
          <th>Fecha</th>
          <th>Tipo</th>
          <th>Estado</th>
          <th>Proveedor</th>
          <th>Monto</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr 
          v-for="(pedido, index) in paginatedPedidos" 
          :key="pedido.id_pedido || index"
          @click="selectPedido(pedido)"
          class="clickable-row"
        >
          <td>{{ pedido.folio || 'N/A' }}</td>
          <td>{{ formatDate(pedido.fecha_pedido) }}</td>
          <td>
            <span class="badge bg-secondary">{{ pedido.tipo || 'N/A' }}</span>
          </td>
          <td>
            <span :class="getStatusClass(pedido.estado)">
              {{ pedido.estado || 'N/A' }}
            </span>
          </td>
          <td class="text-truncate" style="max-width: 200px;" :title="pedido.proveedor">
            {{ pedido.proveedor || 'N/A' }}
          </td>
          <td>{{ formatCurrency(calculateTotal(pedido)) }}</td>
          <td>
            <button 
              class="btn btn-info btn-sm" 
              @click.stop="$emit('showDetail', pedido)"
              title="Ver Detalle"
            >
              <i class="fas fa-eye"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Paginación -->
    <nav aria-label="Paginación de pedidos" v-if="totalPages > 1">
      <ul class="pagination justify-content-center">
        <li class="page-item" :class="{ disabled: currentPage === 1 }">
          <button 
            class="page-link" 
            @click="changePage(currentPage - 1)"
            :disabled="currentPage === 1"
          >
            Anterior
          </button>
        </li>
        
        <li 
          v-for="page in visiblePages" 
          :key="page"
          class="page-item" 
          :class="{ active: page === currentPage }"
        >
          <button class="page-link" @click="changePage(page)">
            {{ page }}
          </button>
        </li>
        
        <li class="page-item" :class="{ disabled: currentPage === totalPages }">
          <button 
            class="page-link" 
            @click="changePage(currentPage + 1)"
            :disabled="currentPage === totalPages"
          >
            Siguiente
          </button>
        </li>
      </ul>
    </nav>

    <!-- Info de paginación -->
    <div class="text-center text-muted mt-3">
      Mostrando {{ startRecord }} - {{ endRecord }} de {{ totalRecords }} pedidos
    </div>
  </div>

  <!-- Loading -->
  <div v-else-if="loading" class="loading-spinner text-center py-5">
    <div class="spinner-border text-primary" role="status">
      <span class="visually-hidden">Cargando...</span>
    </div>
    <p class="mt-3">Buscando pedidos...</p>
  </div>

  <!-- Sin resultados -->
  <div v-else class="no-results text-center py-5">
    <i class="fas fa-search fa-3x text-muted mb-3"></i>
    <h4>No se encontraron resultados</h4>
    <p>Intente modificar los filtros de búsqueda para obtener resultados.</p>
  </div>
</template>

<script>
export default {
  name: 'TableComponent',
  props: {
    pedidos: {
      type: Array,
      default: () => [],
      validator(value) {
        if (!Array.isArray(value)) {
          console.error('TableComponent: pedidos debe ser un array, recibido:', typeof value, value)
          return false
        }
        return true
      }
    },
    loading: {
      type: Boolean,
      default: false
    },
    currentPage: {
      type: Number,
      default: 1
    },
    pageSize: {
      type: Number,
      default: 10
    }
  },
  emits: ['showDetail', 'pageChange', 'selectPedido'],
  computed: {
    // Garantizar que siempre trabajemos con un array válido
    safePedidos() {
      if (Array.isArray(this.pedidos)) {
        return this.pedidos
      }
      console.warn('TableComponent: pedidos no es un array, usando array vacío:', this.pedidos)
      return []
    },
    totalRecords() {
      return this.safePedidos.length
    },
    totalPages() {
      return Math.ceil(this.totalRecords / this.pageSize)
    },
    startRecord() {
      return (this.currentPage - 1) * this.pageSize + 1
    },
    endRecord() {
      const end = this.currentPage * this.pageSize
      return Math.min(end, this.totalRecords)
    },
    paginatedPedidos() {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.safePedidos.slice(start, end)
    },
    visiblePages() {
      const pages = []
      const maxVisible = 5
      let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2))
      let end = Math.min(this.totalPages, start + maxVisible - 1)
      
      if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1)
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      
      return pages
    }
  },
  methods: {
    formatDate(dateString) {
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
    },
    formatCurrency(amount) {
      const value = Number(amount) || 0
      return '$' + value.toLocaleString('es-MX', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    },
    calculateTotal(pedido) {
      const cantidad = Number(pedido.cantidad) || 0
      const precio = Number(pedido.precio) || 0
      return cantidad * precio
    },
    getStatusClass(estado) {
      switch (estado) {
        case 'COMPLETO':
          return 'status-badge status-completed'
        case 'PENDIENTE':
          return 'status-badge status-pending'
        case 'PARCIAL':
          return 'status-badge status-partial'
        default:
          return 'status-badge bg-secondary text-white'
      }
    },
    changePage(page) {
      if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
        this.$emit('pageChange', page)
      }
    },
    selectPedido(pedido) {
      this.$emit('selectPedido', pedido)
    }
  }
}
</script>

<style scoped>
.table-container {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.table {
  margin: 0;
  font-size: 0.9rem;
}

.table thead th {
  background: linear-gradient(135deg, #0D4B76 0%, #1A6B9F 100%);
  color: white;
  border: none;
  padding: 15px 10px;
  font-weight: 600;
  text-align: center;
  vertical-align: middle;
}

.table tbody td {
  padding: 12px 10px;
  vertical-align: middle;
  border-bottom: 1px solid #E9ECEF;
  text-align: center;
}

.clickable-row {
  cursor: pointer;
}

.clickable-row:hover {
  background-color: #F8F9FA !important;
}

.status-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-completed {
  background: #D4EDDA;
  color: #155724;
}

.status-pending {
  background: #FFF3CD;
  color: #856404;
}

.status-partial {
  background: #CCE5FF;
  color: #004085;
}

.pagination .page-link {
  padding: 8px 12px;
  margin: 0 2px;
  border-radius: 6px;
  border: 1px solid #dee2e6;
  background: white;
  color: #0D4B76;
}

.pagination .page-link:hover {
  background: #0D4B76;
  color: white;
  border-color: #0D4B76;
}

.pagination .page-item.active .page-link {
  background: #0D4B76;
  color: white;
  border-color: #0D4B76;
}

.loading-spinner {
  padding: 40px;
}

.no-results {
  padding: 40px;
  color: #6C757D;
}

.text-truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 768px) {
  .table {
    font-size: 0.8rem;
  }
  
  .table thead th,
  .table tbody td {
    padding: 8px 5px;
  }
  
  .pagination {
    flex-wrap: wrap;
  }
  
  .pagination .page-link {
    padding: 6px 10px;
    font-size: 0.9rem;
  }
}
</style>