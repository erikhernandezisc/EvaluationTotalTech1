<template>
  <!-- Modal de Detalle de Pedido -->
  <div class="modal fade" id="orderDetailModal" tabindex="-1" ref="modal">
    <div class="modal-dialog modal-xl">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Detalle del Pedido</h5>
          <button type="button" class="btn-close" @click="hide"></button>
        </div>
        <div class="modal-body">
          <div class="row" v-if="pedido">
            <div class="col-md-6">
              <h6 class="text-primary mb-3">Información General</h6>
              <div class="detail-row">
                <span class="detail-label">Folio:</span>
                <span class="detail-value">{{ pedido.folio || 'N/A' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Fecha:</span>
                <span class="detail-value">{{ formatDate(pedido.fecha_pedido) }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Tipo:</span>
                <span class="detail-value">{{ pedido.tipo || 'N/A' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Iniciales:</span>
                <span class="detail-value">{{ pedido.iniciales || 'N/A' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Estado:</span>
                <span class="detail-value">
                  <span :class="getStatusClass(pedido.estado)">
                    {{ pedido.estado || 'N/A' }}
                  </span>
                </span>
              </div>
            </div>
            <div class="col-md-6">
              <h6 class="text-primary mb-3">Información del Proveedor</h6>
              <div class="detail-row">
                <span class="detail-label">Proveedor:</span>
                <span class="detail-value">{{ pedido.proveedor || 'N/A' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">R.F.C:</span>
                <span class="detail-value">{{ pedido.rfc || 'N/A' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Contacto:</span>
                <span class="detail-value">{{ pedido.contacto || 'N/A' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Teléfono:</span>
                <span class="detail-value">{{ pedido.telefono || 'N/A' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value">{{ pedido.email || 'N/A' }}</span>
              </div>
            </div>
          </div>
          
          <hr class="my-4" v-if="pedido">
          
          <div class="row" v-if="pedido">
            <div class="col-12">
              <h6 class="text-primary mb-3">Información Presupuestal</h6>
              <div class="row">
                <div class="col-md-4">
                  <div class="detail-row">
                    <span class="detail-label">Clave Presupuestal:</span>
                    <span class="detail-value">{{ pedido.clave_presupuestal || 'N/A' }}</span>
                  </div>
                </div>
                <div class="col-md-8">
                  <div class="detail-row">
                    <span class="detail-label">Nombre de Partida:</span>
                    <span class="detail-value">{{ pedido.nombre_partida || 'N/A' }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <hr class="my-4" v-if="pedido">
          
          <div class="row" v-if="pedido">
            <div class="col-md-3">
              <div class="detail-row">
                <span class="detail-label">Cantidad:</span>
                <span class="detail-value">{{ formatNumber(pedido.cantidad) }}</span>
              </div>
            </div>
            <div class="col-md-3">
              <div class="detail-row">
                <span class="detail-label">Cantidad Surtida:</span>
                <span class="detail-value">{{ formatNumber(pedido.cantidad_surtida) }}</span>
              </div>
            </div>
            <div class="col-md-3">
              <div class="detail-row">
                <span class="detail-label">Precio Unitario:</span>
                <span class="detail-value">{{ formatCurrency(pedido.precio) }}</span>
              </div>
            </div>
            <div class="col-md-3">
              <div class="detail-row">
                <span class="detail-label">Unidad:</span>
                <span class="detail-value">{{ pedido.unidad || 'N/A' }}</span>
              </div>
            </div>
          </div>
          
          <div class="row mt-3" v-if="pedido">
            <div class="col-md-6">
              <div class="detail-row">
                <span class="detail-label">Subtotal:</span>
                <span class="detail-value">{{ formatCurrency(subtotal) }}</span>
              </div>
            </div>
            <div class="col-md-6">
              <div class="detail-row">
                <span class="detail-label">Total (con IVA 16%):</span>
                <span class="detail-value fw-bold">{{ formatCurrency(total) }}</span>
              </div>
            </div>
          </div>
          
          <hr class="my-4" v-if="pedido">
          
          <div class="row" v-if="pedido">
            <div class="col-12">
              <h6 class="text-primary mb-3">Información Adicional</h6>
              <div class="detail-row">
                <span class="detail-label">Descripción:</span>
                <span class="detail-value">{{ pedido.descripcion || 'N/A' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Observaciones:</span>
                <span class="detail-value">{{ pedido.observaciones || 'N/A' }}</span>
              </div>
            </div>
          </div>
          
          <!-- Mensaje cuando no hay pedido -->
          <div v-else class="text-center py-4">
            <i class="fas fa-exclamation-circle fa-3x text-muted mb-3"></i>
            <h5>No hay información del pedido</h5>
            <p class="text-muted">No se pudo cargar la información del pedido seleccionado.</p>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="hide">
            Cerrar
          </button>
          <button type="button" class="btn btn-primary" @click="imprimirDetalle" v-if="pedido">
            Imprimir Detalle
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DetailComponent',
  props: {
    pedido: {
      type: Object,
      default: null
    }
  },
  computed: {
    subtotal() {
      if (!this.pedido) return 0
      const cantidad = Number(this.pedido.cantidad) || 0
      const precio = Number(this.pedido.precio) || 0
      return cantidad * precio
    },
    total() {
      const subtotalValue = this.subtotal
      const iva = subtotalValue * 0.16
      return subtotalValue + iva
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
      backdrop.id = 'detail-modal-backdrop'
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
      const backdrop = document.getElementById('detail-modal-backdrop')
      if (backdrop) {
        backdrop.remove()
      }
    },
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
    formatNumber(value) {
      const number = Number(value) || 0
      return number.toLocaleString('es-MX')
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
    imprimirDetalle() {
      // Crear una nueva ventana para imprimir solo el contenido del modal
      const printContent = this.generatePrintContent()
      const printWindow = window.open('', '_blank')
      
      if (printWindow) {
        printWindow.document.write(printContent)
        printWindow.document.close()
        printWindow.focus()
        
        // Esperar a que se cargue el contenido y luego imprimir
        setTimeout(() => {
          printWindow.print()
          printWindow.close()
        }, 250)
      } else {
        // Fallback si no se puede abrir ventana nueva
        alert('No se pudo abrir la ventana de impresión. Verifique que las ventanas emergentes estén habilitadas.')
      }
    },
    generatePrintContent() {
      if (!this.pedido) return ''
      
      return `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Detalle del Pedido - ${this.pedido.folio || 'N/A'}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .section { margin-bottom: 20px; }
            .section h3 { color: #0D4B76; border-bottom: 2px solid #0D4B76; padding-bottom: 5px; }
            .detail-row { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #eee; }
            .detail-label { font-weight: bold; color: #0D4B76; }
            .detail-value { color: #333; }
            .total-row { font-weight: bold; font-size: 1.1em; }
            @media print { 
              body { margin: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Detalle del Pedido</h1>
            <h2>${this.pedido.folio || 'N/A'}</h2>
          </div>
          
          <div class="section">
            <h3>Información General</h3>
            <div class="detail-row">
              <span class="detail-label">Folio:</span>
              <span class="detail-value">${this.pedido.folio || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Fecha:</span>
              <span class="detail-value">${this.formatDate(this.pedido.fecha_pedido)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Tipo:</span>
              <span class="detail-value">${this.pedido.tipo || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Estado:</span>
              <span class="detail-value">${this.pedido.estado || 'N/A'}</span>
            </div>
          </div>
          
          <div class="section">
            <h3>Información del Proveedor</h3>
            <div class="detail-row">
              <span class="detail-label">Proveedor:</span>
              <span class="detail-value">${this.pedido.proveedor || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">R.F.C:</span>
              <span class="detail-value">${this.pedido.rfc || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Contacto:</span>
              <span class="detail-value">${this.pedido.contacto || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Teléfono:</span>
              <span class="detail-value">${this.pedido.telefono || 'N/A'}</span>
            </div>
          </div>
          
          <div class="section">
            <h3>Información del Producto</h3>
            <div class="detail-row">
              <span class="detail-label">Descripción:</span>
              <span class="detail-value">${this.pedido.descripcion || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Cantidad:</span>
              <span class="detail-value">${this.formatNumber(this.pedido.cantidad)} ${this.pedido.unidad || ''}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Precio Unitario:</span>
              <span class="detail-value">${this.formatCurrency(this.pedido.precio)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Subtotal:</span>
              <span class="detail-value">${this.formatCurrency(this.subtotal)}</span>
            </div>
            <div class="detail-row total-row">
              <span class="detail-label">Total (con IVA 16%):</span>
              <span class="detail-value">${this.formatCurrency(this.total)}</span>
            </div>
          </div>
          
          <div class="section">
            <h3>Observaciones</h3>
            <p>${this.pedido.observaciones || 'N/A'}</p>
          </div>
        </body>
        </html>
      `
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

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #E9ECEF;
}

.detail-label {
  font-weight: 600;
  color: #0D4B76;
  flex: 0 0 40%;
}

.detail-value {
  color: #2C3E50;
  flex: 1;
  text-align: right;
  word-break: break-word;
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
  
  .detail-row {
    flex-direction: column;
    text-align: left;
  }
  
  .detail-label,
  .detail-value {
    flex: none;
    text-align: left;
  }
  
  .detail-value {
    margin-top: 5px;
    font-weight: normal;
  }
  
  .modal-footer {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .modal-footer .btn {
    width: 100%;
  }
}

@media print {
  .modal {
    position: static !important;
    display: block !important;
  }
  
  .modal-dialog {
    margin: 0 !important;
    max-width: none !important;
  }
  
  .modal-content {
    border: none !important;
    box-shadow: none !important;
  }
  
  .modal-header,
  .modal-footer {
    display: none !important;
  }
}
</style>