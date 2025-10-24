# Consulta de Pedidos - Vue 3

Aplicación web para consultar y gestionar pedidos de compras, desarrollada con Vue 3, Vite, Bootstrap 5 y Axios.

## 🚀 Características

- **Consulta de pedidos** con filtros básicos y avanzados
- **Tabla responsive** con paginación y ordenamiento
- **Modal de detalles** completo con información del pedido
- **Exportación** a Excel y PDF
- **Diseño responsive** compatible con móviles
- **API integrada** con sistema CAASIM

## 📋 Componentes

### Componentes Principales

- **`TableComponent.vue`**: Tabla de pedidos con paginación
- **`FiltersComponent.vue`**: Filtros básicos de búsqueda
- **`AdvancedFiltersComponent.vue`**: Modal con filtros avanzados
- **`DetailComponent.vue`**: Modal de detalle del pedido

### Servicios

- **`pedidosService.js`**: Conexión con API para obtener pedidos

## 🛠️ Tecnologías

- **Vue 3** - Framework JavaScript reactivo
- **Vite** - Build tool y dev server
- **Bootstrap 5** - Framework CSS
- **Axios** - Cliente HTTP para API
- **Font Awesome** - Iconos

## 📦 Instalación y Configuración

### Instalar dependencias

```sh
npm install
```

### Ejecutar en desarrollo

```sh
npm run dev
```

### Construir para producción

```sh
npm run build
```

### Linting

```sh
npm run lint
```

## 🔧 Configuración de la API

La aplicación está configurada para conectarse a:
```
http://108.60.201.12/WebApiLicitacionesCaasim/api/pedido/ListaSelAll
```

**Autenticación automática:**
- Usuario: `admin`
- Contraseña: `admin`

## 📱 Uso de la Aplicación

1. **Seleccionar año**: Campo obligatorio para realizar búsquedas
2. **Aplicar filtros**: Usar filtros básicos o hacer clic en "Filtros Avanzados"
3. **Ver resultados**: La tabla muestra los pedidos con paginación automática
4. **Ver detalles**: Click en cualquier fila o botón de detalle
5. **Exportar**: Usar botones de exportación a Excel/PDF

## 🎯 Funcionalidades Principales

### Filtros Básicos
- Año (obligatorio)
- Folio del pedido
- Proveedor
- Clave presupuestal
- Tipo de pedido
- Rango de fechas
- Estado del pedido

### Modal de Detalles
- Información general del pedido
- Datos completos del proveedor
- Información presupuestal
- Detalles del producto con cálculos
- Subtotal e IVA (16%)
- Función de impresión integrada

## 🔄 Estados de Pedidos

- **COMPLETO** 🟢: Pedido entregado completamente
- **PENDIENTE** 🟡: Pedido sin entregar
- **PARCIAL** 🔵: Pedido entregado parcialmente

## 💡 Características Técnicas

- **Manejo robusto de errores** con null coalescing
- **Fallback automático** a datos de ejemplo si la API falla
- **Diseño responsive** para móviles y tablets
- **Paginación eficiente** con navegación intuitiva
- **Formateo automático** de fechas y monedas mexicanas

---

**🌟 La aplicación está lista para usar con `npm run dev`**
