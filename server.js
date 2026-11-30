const express = require('express');
const path = require('path');
const app = express();
const PUERTO = 3000;

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname))); // Lee los archivos directamente de la carpeta actual

// ==========================================
// API DE PRODUCTOS Y CONTACTO
// ==========================================

const productos = [
  { id: 1, nombre: 'Pastel de Chocolate Artesanal', descripcion: 'Delicioso pastel húmedo de chocolate con cobertura de fudge y fresas frescas.', precio: 25.00, categoria: 'Pasteles' },
  { id: 2, nombre: 'Cupcakes de Vainilla y Fresa', descripcion: 'Pack de 6 cupcakes decorados con crema de mantequilla y toque de fresa.', precio: 12.50, categoria: 'Cupcakes' },
  { id: 3, nombre: 'Cheesecake de Maracuyá', descripcion: 'Clásico cheesecake cremoso con salsa natural de maracuyá y base de galleta.', precio: 18.00, categoria: 'Postres Individuales' },
  { id: 4, nombre: 'Galletas Finas de Mantequilla', descripcion: 'Caja surtida de 12 galletas artesanales horneadas con mantequilla pura.', precio: 8.00, categoria: 'Galletas' }
];

const mensajes = [];

// Ruta GET /api/menu
app.get('/api/menu', (req, res) => {
  res.json(productos);
});

// Ruta POST /api/contacto
app.post('/api/contacto', (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !correo.includes('@') || !mensaje) {
    return res.status(400).json({ error: 'Por favor, complete todos los campos y asegúrese de que el correo incluya "@".' });
  }

  mensajes.push({ nombre, correo, mensaje, fecha: new Date() });
  res.status(201).json({ texto: '¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.' });
});

// Ruta para revisar mensajes guardados
app.get('/api/mensajes', (req, res) => {
  res.json(mensajes);
});

// Iniciar servidor
app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`);
});