// ==========================================
// PROYECTO FINAL: Aplicación Reactiva con Vue.js 3
// Propósito: Consumir la API /api/menu de Express, filtrar productos
// por categoría y calcular el presupuesto de un pedido en tiempo real.
// ==========================================

const { createApp } = Vue;

createApp({
  // 1. Estado reactivo (datos que Vue vigila automáticamente)
  data() {
    return {
      productos: [],                  // Lista completa traída desde Express
      categoriaSeleccionada: 'Todas', // Filtro actual del <select>
      pedido: [],                     // Lista de productos agregados por el usuario
      cargando: true,                 // Indicador de carga inicial
      error: null                     // Mensaje en caso de fallo de conexión
    };
  },

  // 2. Propiedades computadas (se recalculan solas cuando cambian los datos)
  computed: {
    // Filtra los productos según la categoría elegida en el menú desplegable
    productosFiltrados() {
      if (this.categoriaSeleccionada === 'Todas') {
        return this.productos;
      }
      return this.productos.filter(
        producto => producto.categoria === this.categoriaSeleccionada
      );
    },

    // Suma el precio de todos los productos agregados al pedido
    totalPagar() {
      return this.pedido.reduce((suma, item) => suma + item.precio, 0);
    },

    // Devuelve la cantidad total de artículos seleccionados
    totalArticulos() {
      return this.pedido.length;
    }
  },

  // 3. Métodos (acciones disparadas por eventos @click del usuario)
  methods: {
    // Obtiene los productos reales desde el servidor Express (/api/menu)
    async cargarMenuDesdeAPI() {
      try {
        const respuesta = await fetch('/api/menu');
        if (!respuesta.ok) {
          throw new Error('No se pudo obtener el menú del servidor.');
        }
        this.productos = await respuesta.json();
      } catch (err) {
        this.error = 'Error al conectar con la API: ' + err.message;
      } finally {
        this.cargando = false;
      }
    },

    // Agrega un postre al arreglo reactivo del pedido
    agregarAlPedido(producto) {
      this.pedido.push(producto);
    },

    // Elimina un postre del pedido según su posición
    quitarDelPedido(indice) {
      this.pedido.splice(indice, 1);
    }
  },

  // 4. Ciclo de vida: se ejecuta automáticamente al montar la app en el HTML
  mounted() {
    this.cargarMenuDesdeAPI();
  }
}).mount('#app-vue-menu');