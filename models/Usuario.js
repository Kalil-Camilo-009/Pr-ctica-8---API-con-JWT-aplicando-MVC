const mongoose = require('mongoose')

// Esquema que define la estructura de cada usuario en MongoDB
const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
})

// Exportamos el modelo para usarlo en los controladores de autenticación para su buen funcionamineto
module.exports = mongoose.model('Usuario', usuarioSchema)