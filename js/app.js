const nombreNegocio = "Dulce Sabor";
let estaAbierta = true;
const precioBasePastel = 12.50;
let mesasDisponibles = 5;

console.log("--- DATOS DEL NEGOCIO ---");
console.log("Nombre:", nombreNegocio);
console.log("¿Está abierta?:", estaAbierta);
console.log("Precio base:", precioBasePastel);
console.log("Mesas disponibles:", mesasDisponibles);

const menu = [
  { nombre: "Tres Leches", descripcion: "Clásico pastel esponjoso bañado en tres tipos de leche.", precio: 3.50 },
  { nombre: "Pie de Limón", descripcion: "Base crujiente con crema suave de limón y merengue tostado.", precio: 3.00 },
  { nombre: "Brownie de Chocolate", descripcion: "Brownie húmedo con nueces y cobertura de fudge.", precio: 2.50 }
];

console.log("--- MENÚ INICIAL ---");
console.log(menu);

function calcularTotalPedido(precio, cantidad) {
  return precio * cantidad;
}

const totalEjemplo = calcularTotalPedido(precioBasePastel, 2);
console.log("Total de ejemplo (2 pasteles base): $" + totalEjemplo.toFixed(2));

const tarjetasMenu = document.querySelectorAll('.producto, article, .tarjeta');
tarjetasMenu.forEach(tarjeta => {
  tarjeta.addEventListener('mouseover', () => {
    tarjeta.classList.add('resaltado');
  });
  tarjeta.addEventListener('mouseout', () => {
    tarjeta.classList.remove('resaltado');
  });
});

// ==========================================
// LABORATORIO 5: Contenido Dinámico (Solo en contenedor específico)
// ==========================================
const productosNuevos = [
  { 
    nombre: "Tarta Tatin de Manzana", 
    descripcion: "Tarta caramelizada de manzana hojaldrada, servida tibia.", 
    precio: 4.50,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjQf6qdIj08d8NNk3qpcAi8KzyUyrYTuokWSttcmCSGkYDH1E5W-CgEETZ&s=10"
  },
  { 
    nombre: "Cheesecake de Frutos Rojos", 
    descripcion: "Cremoso pastel de queso al horno sobre base crocante con mermelada artesanal.", 
    precio: 3.80,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnd7WaXqq6T25JUjKJ8rqb5Do17WtDhzKc_7dr0V2F5g&s=10"
  }
];

const contenedorProductos = document.querySelector('#contenedor-dinamico');
if (contenedorProductos) {
  contenedorProductos.className = 'contenedor-tarjetas';

  productosNuevos.forEach(producto => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'producto';
    tarjeta.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>${producto.descripcion}</p>
      <p><strong>Precio:</strong> $${producto.precio.toFixed(2)}</p>
    `;
    contenedorProductos.appendChild(tarjeta);
  });
}

// ==========================================
// LABORATORIO 6 - PARTE A: Menú Hamburguesa
// ==========================================
const botonMenu = document.querySelector('.menu-toggle');
const navLista = document.querySelector('nav');
if (botonMenu && navLista) {
  botonMenu.addEventListener('click', () => {
    navLista.classList.toggle('activo');
  });
}

// ==========================================
// LABORATORIO 6 - PARTE B: Estado de Carga y Sonido en Formulario
// ==========================================
const formContacto = document.querySelector('#form-contacto') || document.querySelector('form');
const mensajeFeedback = document.querySelector('#form-mensaje');
const sonidoExito = new Audio('audio/exito.mp3');

if (formContacto && mensajeFeedback) {
  const selectMotivo = document.querySelector('#motivo');
  const campoEspecificar = document.querySelector('#campo-especificar');
  const botonSubmit = formContacto.querySelector('button[type="submit"], .btn');

  function actualizarVisibilidadCampo() {
    if (selectMotivo && campoEspecificar) {
      if (selectMotivo.value === 'otro') {
        campoEspecificar.style.display = 'block';
      } else {
        campoEspecificar.style.display = 'none';
      }
    }
  }

  if (selectMotivo) {
    actualizarVisibilidadCampo();
    selectMotivo.addEventListener('change', actualizarVisibilidadCampo);
  }

  formContacto.addEventListener('submit', (event) => {
    event.preventDefault();

    if (botonSubmit) {
      const textoOriginal = botonSubmit.textContent;
      botonSubmit.textContent = 'Enviando...';
      botonSubmit.disabled = true;

      setTimeout(() => {
        const nombre = document.querySelector('#nombre') ? document.querySelector('#nombre').value.trim() : '';
        const correo = document.querySelector('#correo') ? document.querySelector('#correo').value.trim() : '';
        const mensaje = document.querySelector('#mensaje') ? document.querySelector('#mensaje').value.trim() : '';
        const detalleMotivo = document.querySelector('#detalle-motivo') ? document.querySelector('#detalle-motivo').value.trim() : '';
        const esMotivoOtroVacio = (selectMotivo && selectMotivo.value === 'otro' && detalleMotivo === '');

        if (nombre === '' || correo === '' || !correo.includes('@') || mensaje === '' || esMotivoOtroVacio) {
          mensajeFeedback.textContent = 'Por favor, completa todos los campos obligatorios correctamente.';
          mensajeFeedback.className = 'error';
        } else {
          let metodoContacto = 'correo electrónico';
          const radioMarcado = document.querySelector('input[name="metodo"]:checked');
          if (radioMarcado) {
            metodoContacto = radioMarcado.value;
          }

          mensajeFeedback.textContent = `¡Gracias, ${nombre}! Tu mensaje ha sido enviado con éxito. Te contactaremos vía ${metodoContacto}.`;
          mensajeFeedback.className = 'exito';
          sonidoExito.play();
          formContacto.reset();
          actualizarVisibilidadCampo();
        }

        botonSubmit.disabled = false;
        botonSubmit.textContent = textoOriginal;
      }, 800);
    }
  });
}

// ==========================================
// LABORATORIO 6 - PARTE C: Control de Video
// ==========================================
const video = document.querySelector('#video-postres');
const botonVideo = document.querySelector('#btn-video');
if (video && botonVideo) {
  botonVideo.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      botonVideo.textContent = 'Pausar Video';
    } else {
      video.pause();
      botonVideo.textContent = 'Reproducir Video';
    }
  });
}

// ==========================================
// LABORATORIO 6 - PARTE D: Audio de Fondo
// ==========================================
const musica = document.querySelector('#audio-fondo');
const botonMusica = document.querySelector('#btn-musica');
if (musica && botonMusica) {
  botonMusica.addEventListener('click', () => {
    if (musica.paused) {
      musica.play();
      botonMusica.textContent = 'Pausar Música';
    } else {
      musica.pause();
      botonMusica.textContent = 'Reproducir Música';
    }
  });
}


const canvas = document.querySelector('#canvasSello');
if (canvas) {
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#EC407A';
  ctx.beginPath();
  ctx.arc(100, 50, 40, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('100% ARTESANAL', 100, 45);
  ctx.fillText('DULCE SABOR', 100, 60);
}
