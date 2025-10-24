<template>
  <div class="filters-section">
    <h3 class="filters-title">
      <i class="fas fa-filter"></i>
      Filtros de Búsqueda
    </h3>
    
    <div class="row">
      <div class="col-md-3 mb-3">
        <label class="form-label">Año *</label>
        <select class="form-select" v-model="localFilters.year" required>
          <option value="">Seleccione un año</option>
          <option value="2025" selected>2025</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
          <option value="2021">2021</option>
          <option value="2020">2020</option>
        </select>
      </div>
      
      <div class="col-md-3 mb-3">
        <label class="form-label">Folio</label>
        <input 
          type="text" 
          class="form-control" 
          v-model="localFilters.folio" 
          placeholder="Ej: PED-2024-001"
        >
      </div>
      
      <div class="col-md-3 mb-3">
        <label class="form-label">Proveedor</label>
        <select class="form-select" v-model="localFilters.proveedor">
          <option value="">Todos los proveedores</option>
          <option 
            v-for="proveedor in proveedores" 
            :key="proveedor.id || proveedor.nombre"
            :value="proveedor.nombre"
          >
            {{ proveedor.nombre }}
          </option>
        </select>
      </div>
      
      <div class="col-md-3 mb-3">
        <label class="form-label">Clave Presupuestal</label>
        <select class="form-select" v-model="localFilters.clavePresupuestal">
          <option value="">Todas las claves</option>
          <option value="2110">2110 - Materiales de Administración</option>
          <option value="2120">2120 - Materiales y Artículos de Construcción</option>
          <option value="2140">2140 - Materiales y Artículos Metálicos</option>
          <option value="2150">2150 - Material Eléctrico y Electrónico</option>
          <option value="2160">2160 - Material de Limpieza</option>
          <option value="2170">2170 - Materiales y Útiles de Impresión</option>
        </select>
      </div>
      
      <div class="col-md-3 mb-3">
        <label class="form-label">Tipo de Pedido</label>
        <select class="form-select" v-model="localFilters.tipo">
          <option value="">Todos los tipos</option>
          <option value="NORMAL">Normal</option>
          <option value="URGENTE">Urgente</option>
          <option value="PROGRAMADO">Programado</option>
          <option value="ESPECIAL">Especial</option>
        </select>
      </div>
      
      <div class="col-md-3 mb-3">
        <label class="form-label">Fecha Desde</label>
        <input 
          type="date" 
          class="form-control" 
          v-model="localFilters.fechaInicio"
        >
      </div>
      
      <div class="col-md-3 mb-3">
        <label class="form-label">Fecha Hasta</label>
        <input 
          type="date" 
          class="form-control" 
          v-model="localFilters.fechaFin"
        >
      </div>
      
      <div class="col-md-3 mb-3">
        <label class="form-label">Estado</label>
        <select class="form-select" v-model="localFilters.estado">
          <option value="">Todos los estados</option>
          <option 
            v-for="estado in estados" 
            :key="estado.id_estado_pedido || estado.descripcion"
            :value="estado.descripcion"
          >
            {{ estado.descripcion }}
          </option>
        </select>
      </div>
    </div>
    
    <div class="row mt-3">
      <div class="col-12">
        <div class="d-flex gap-3 flex-wrap">
          <button 
            type="button" 
            class="btn btn-primary" 
            @click="buscar"
            :disabled="!localFilters.year"
          >
            <i class="fas fa-search"></i>
            Buscar
          </button>
          <button 
            type="button" 
            class="btn btn-secondary" 
            @click="limpiarFiltros"
          >
            <i class="fas fa-eraser"></i>
            Limpiar Filtros
          </button>
          <button 
            type="button" 
            class="btn btn-info" 
            @click="$emit('showAdvancedFilters')"
          >
            <i class="fas fa-cog"></i>
            Filtros Avanzados
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FiltersComponent',
  props: {
    filters: {
      type: Object,
      default: () => ({})
    },
    estados: {
      type: Array,
      default: () => []
    },
    proveedores: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['search', 'showAdvancedFilters'],
  data() {
    const currentYear = new Date().getFullYear()
    return {
      localFilters: {
        year: '2024',
        folio: '',
        proveedor: '',
        clavePresupuestal: '',
        tipo: '',
        fechaInicio: `${currentYear}-01-01`,
        fechaFin: `${currentYear}-12-31`,
        estado: '',
        ...this.filters
      }
    }
  },
  watch: {
    filters: {
      handler(newFilters) {
        this.localFilters = { ...this.localFilters, ...newFilters }
      },
      deep: true
    }
  },
  methods: {
    buscar() {
      if (!this.localFilters.year) {
        alert('Por favor seleccione un año para realizar la búsqueda.')
        return
      }
      
      // Limpiar valores vacíos
      const filtrosLimpios = {}
      Object.keys(this.localFilters).forEach(key => {
        if (this.localFilters[key] && this.localFilters[key].trim() !== '') {
          filtrosLimpios[key] = this.localFilters[key]
        }
      })
      
      this.$emit('search', filtrosLimpios)
    },
    limpiarFiltros() {
      const currentYear = new Date().getFullYear()
      this.localFilters = {
        year: '',
        folio: '',
        proveedor: '',
        clavePresupuestal: '',
        tipo: '',
        fechaInicio: `${currentYear}-01-01`,
        fechaFin: `${currentYear}-12-31`,
        estado: ''
      }
    }
  },
  mounted() {
    // Establecer año actual por defecto
    if (!this.localFilters.year) {
      this.localFilters.year = '2024'
    }
  }
}
</script>

<style scoped>
.filters-section {
  background: #F8F9FA;
  border: 2px solid #E9ECEF;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 30px;
}

.filters-title {
  color: #0D4B76;
  font-weight: 600;
  font-size: 1.3rem;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.form-label {
  font-weight: 600;
  color: #0D4B76;
  margin-bottom: 8px;
}

.form-control, .form-select {
  border: 2px solid #E9ECEF;
  border-radius: 8px;
  padding: 12px 15px;
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.form-control:focus, .form-select:focus {
  border-color: #1A6B9F;
  box-shadow: 0 0 0 0.2rem rgba(26, 107, 159, 0.25);
}

.btn-primary {
  background: linear-gradient(135deg, #0D4B76 0%, #1A6B9F 100%);
  border: none;
  border-radius: 8px;
  padding: 12px 25px;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(13, 75, 118, 0.3);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(13, 75, 118, 0.4);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn-secondary {
  background: linear-gradient(135deg, #6C757D 0%, #5A6268 100%);
  border: none;
  border-radius: 8px;
  padding: 12px 25px;
  font-weight: 600;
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

@media (max-width: 768px) {
  .filters-section {
    padding: 15px;
  }
  
  .filters-title {
    font-size: 1.1rem;
  }
  
  .d-flex.gap-3 {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
  }
}
</style>