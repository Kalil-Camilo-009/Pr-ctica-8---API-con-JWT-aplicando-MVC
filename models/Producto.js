const mongoose = require('mongoose')
 
// Esquema que define la estructura y reglas de cada producto en MongoDB
const productoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    // TODO: agrega descripcion y precio
    descripcion: {
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true,
        min: 0
    }
})

// Exportamos el modelo para usarlo en app.js (en MongoDB usará la colección 'productos')
module.exports = mongoose.model('Producto', productoSchema)