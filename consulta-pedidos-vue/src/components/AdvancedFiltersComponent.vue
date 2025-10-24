<template>
  <!-- Modal de Filtros Avanzados -->
  <div class="modal fade" id="advancedFiltersModal" tabindex="-1" ref="modal">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Filtros Avanzados</h5>
          <button type="button" class="btn-close" @click="hide"></button>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Monto Desde</label>
              <input 
                type="number" 
                class="form-control" 
                v-model="advancedFilters.montoDesde" 
                step="0.01" 
                min="0"
                placeholder="0.00"
              >
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Monto Hasta</label>
              <input 
                type="number" 
                class="form-control" 
                v-model="advancedFilters.montoHasta" 
                step="0.01" 
                min="0"
                placeholder="0.00"
              >
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Responsable (Iniciales)</label>
              <select class="form-select" v-model="advancedFilters.responsable">
                <option value="">Todos los responsables</option>
                <option value="JGH">JGH - Juan García Hernández</option>
                <option value="MRL">MRL - María Rodríguez López</option>
                <option value="CAM">CAM - Carlos Álvarez Martínez</option>
                <option value="LPV">LPV - Laura Pérez Vázquez</option>
                <option value="RMC">RMC - Roberto Morales Castro</option>
              </select>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Departamento</label>
              <select class="form-select" v-model="advancedFilters.departamento">
                <option value="">Todos los departamentos</option>
                <option value="ADMIN">Administración</option>
                <option value="OBRAS">Obras Públicas</option>
                <option value="SALUD">Salud</option>
                <option value="EDUCACION">Educación</option>
                <option value="SEGURIDAD">Seguridad Pública</option>
              </select>
            </div>
            <div class="col-md-12 mb-3">
              <label class="form-label">Palabras Clave en Descripción</label>
              <input 
                type="text" 
                class="form-control" 
                v-model="advancedFilters.palabrasClave" 
                placeholder="Ej: computadora, papel, construcción"
              >
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Prioridad</label>
              <select class="form-select" v-model="advancedFilters.prioridad">
                <option value="">Todas las prioridades</option>
                <option value="ALTA">Alta</option>
                <option value="MEDIA">Media</option>
                <option value="BAJA">Baja</option>
              </select>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Estado de Entrega</label>
              <select class="form-select" v-model="advancedFilters.estadoEntrega">
                <option value="">Todos los estados</option>
                <option value="ENTREGADO">Entregado</option>
                <option value="EN_TRANSITO">En Tránsito</option>
                <option value="PENDIENTE_ENTREGA">Pendiente de Entrega</option>
                <option value="RETRASADO">Retrasado</option>
              </select>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Cantidad Mínima</label>
              <input 
                type="number" 
                class="form-control" 
                v-model="advancedFilters.cantidadMin" 
                min="0"
                placeholder="0"
              >
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Cantidad Máxima</label>
              <input 
                type="number" 
                class="form-control" 
                v-model="advancedFilters.cantidadMax" 
                min="0"
                placeholder="0"
              >
            </div>
            <div class="col-md-12 mb-3">
              <label class="form-label">RFC del Proveedor</label>
              <input 
                type="text" 
                class="form-control" 
                v-model="advancedFilters.rfc" 
                placeholder="Ej: DIC850315ABC"
                maxlength="13"
              >
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="hide">
            Cancelar
          </button>
          <button type="button" class="btn btn-warning" @click="limpiarFiltros">
            Limpiar Filtros
          </button>
          <button type="button" class="btn btn-primary" @click="aplicarFiltros">
            Aplicar Filtros
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdvancedFiltersComponent',
  emits: ['applyFilters'],
  data() {
    return {
      advancedFilters: {
        montoDesde: '',
        montoHasta: '',
        responsable: '',
        departamento: '',
        palabrasClave: '',
        prioridad: '',
        estadoEntrega: '',
        cantidadMin: '',
        cantidadMax: '',
        rfc: ''
      }
    }
  },
  methods: {
    show() {
      // Mostrar el modal usando Bootstrap
      try {
        if (window.bootstrap && window.bootstrap.Modal) {
          const modal = new window.bootstrap.Modal(this.$refs.modal)
          modal.show()
        } else {
          // Fallback si Bootstrap no está cargado
          this.showManualModal()
        }
      } catch (error) {
        console.error('Error mostrando modal:', error)
        // Fallback manual
        this.showManualModal()
      }
    },
    hide() {
      // Ocultar el modal
      try {
        if (window.bootstrap && window.bootstrap.Modal) {
          const modal = window.bootstrap.Modal.getInstance(this.$refs.modal)
          if (modal) {
            modal.hide()
          } else {
            this.hideManualModal()
          }
        } else {
          // Fallback si Bootstrap no está cargado
          this.hideManualModal()
        }
      } catch (error) {
        console.error('Error ocultando modal:', error)
        // Fallback manual
        this.hideManualModal()
      }
    },
    showManualModal() {
      // Crear backdrop
      const backdrop = document.createElement('div')
      backdrop.className = 'modal-backdrop fade show'
      backdrop.id = 'advanced-modal-backdrop'
      document.body.appendChild(backdrop)
      
      // Mostrar modal
      this.$refs.modal.style.display = 'block'
      this.$refs.modal.classList.add('show')
      document.body.classList.add('modal-open')
      
      // Click en backdrop para cerrar
      backdrop.addEventListener('click', () => {
        this.hide()
      })
    },
    hideManualModal() {
      // Ocultar modal
      this.$refs.modal.style.display = 'none'
      this.$refs.modal.classList.remove('show')
      document.body.classList.remove('modal-open')
      
      // Remover backdrop
      const backdrop = document.getElementById('advanced-modal-backdrop')
      if (backdrop) {
        backdrop.remove()
      }
    },
    aplicarFiltros() {
      // Limpiar valores vacíos
      const filtrosLimpios = {}
      Object.keys(this.advancedFilters).forEach(key => {
        const value = this.advancedFilters[key]
        if (value !== null && value !== undefined && value !== '') {
          if (typeof value === 'string') {
            if (value.trim() !== '') {
              filtrosLimpios[key] = value.trim()
            }
          } else {
            filtrosLimpios[key] = value
          }
        }
      })
      
      this.$emit('applyFilters', filtrosLimpios)
      this.hide()
      
      // Mostrar mensaje de confirmación
      if (Object.keys(filtrosLimpios).length > 0) {
        alert(`Filtros avanzados aplicados: ${Object.keys(filtrosLimpios).length} criterios activos`)
      } else {
        alert('No se aplicaron filtros (todos los campos están vacíos)')
      }
    },
    limpiarFiltros() {
      this.advancedFilters = {
        montoDesde: '',
        montoHasta: '',
        responsable: '',
        departamento: '',
        palabrasClave: '',
        prioridad: '',
        estadoEntrega: '',
        cantidadMin: '',
        cantidadMax: '',
        rfc: ''
      }
    },
    setFilters(filters) {
      // Método para establecer filtros desde el componente padre
      this.advancedFilters = { ...this.advancedFilters, ...filters }
    },
    handleKeydown(event) {
      if (event.key === 'Escape') {
        this.hide()
      }
    }
  },
  mounted() {
    // Agregar listener para cerrar con Escape
    document.addEventListener('keydown', this.handleKeydown)
  },
  beforeUnmount() {
    // Remover listener
    document.removeEventListener('keydown', this.handleKeydown)
  }
}
</script>

<style scoped>
.modal-header {
  background: linear-gradient(135deg, #0D4B76 0%, #1A6B9F 100%);
  color: white;
  border-bottom: none;
}

.modal-title {
  font-weight: 600;
}

.btn-close {
  filter: invert(1);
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
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(13, 75, 118, 0.3);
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

.btn-secondary {
  background: linear-gradient(135deg, #6C757D 0%, #5A6268 100%);
  border: none;
  border-radius: 8px;
  padding: 12px 25px;
  font-weight: 600;
  transition: all 0.3s ease;
}

@media (max-width: 768px) {
  .modal-dialog {
    margin: 0.5rem;
  }
  
  .modal-body {
    padding: 1rem;
  }
  
  .form-control, .form-select {
    padding: 10px 12px;
    font-size: 0.9rem;
  }
  
  .btn {
    padding: 10px 20px;
    font-size: 0.9rem;
  }
  
  .modal-footer {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .modal-footer .btn {
    width: 100%;
  }
}
</style>