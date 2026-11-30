require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// Conexión a MongoDB usando la URI definida en .env
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB exitosamente')
    })
    .catch((error) => {
        console.error('Error al conectar a MongoDB:', error.message)
    })

// Montar rutas principales de la API
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// Iniciar el servidor HTTP
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})