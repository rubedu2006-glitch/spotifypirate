// Importaciones necesarias: Express para el servidor, MongoClient para la conexión a MongoDB y dotenv para variables de entorno
const express = require('express');
const { MongoClient } = require('mongodb');
require('dotenv').config({ path: './config.env' });

// Creación de la aplicación Express y middleware para parsear JSON en las solicitudes
const app = express();
app.use(express.json());

// permite solicitudes desde localhost:3000
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  next();
});

// URI de conexión a MongoDB Atlas desde variables de entorno
const uri = process.env.Atlas_Uri;
const client = new MongoClient(uri);

// Función asíncrona para conectar a la base de datos MongoDB y obtener la colección de usuarios
async function connectDB() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    return client.db('spotipirata').collection('Usuarios');
  } catch (e) {
    console.error('DB Error:', e);
    throw e;
  }
}

// Ruta POST para registro de usuario: valida campos, verifica existencia y guarda en BD
app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Se requieren nombre de usuario y contraseña' });
  }

  try {
    const collection = await connectDB();
    const user = await collection.findOne({ username });
    if (user) return res.status(400).json({ error: 'El usuario ya existe' });
    
    await collection.insertOne({ 
      username, 
      password, 
      createdAt: new Date()
    });
    res.json({ message: 'Usuario creado exitosamente' });
  } catch (e) {
    console.error('Registration error:', e);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Ruta POST para login de usuario: valida campos y verifica credenciales en BD
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Se requieren nombre de usuario y contraseña' });
  }

  try {
    const collection = await connectDB();
    const user = await collection.findOne({ username, password });
    if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });
    
    res.json({ 
      message: 'Inicio de sesión exitoso', 
      user: { username: user.username } 
    });
  } catch (e) {
    console.error('Login error:', e);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Ruta GET para verificar salud del servidor y conexión a BD
app.get('/health', async (req, res) => {
  try {
    const collection = await connectDB();
    await collection.findOne({});
    res.json({ status: 'OK', database: 'Conectado' });
  } catch (e) {
    res.status(500).json({ status: 'Error', database: 'Desconectado' });
  }
});

// Iniciación del servidor en puerto 3001
app.listen(3001, () => console.log('servidor corriendo en puerto 3001'));