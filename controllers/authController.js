const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro - Registrar un nuevo usuario
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Validar que lleguen los tres campos obligatorios
        if (
            !nombre || typeof nombre !== 'string' || !nombre.trim() ||
            !email || typeof email !== 'string' || !email.trim() ||
            !password || typeof password !== 'string' || !password.trim()
        ) {
            return res.status(400).json({
                mensaje: 'Los campos nombre, email y password son obligatorios'
            })
        }

        const emailNormalizado = email.trim().toLowerCase()

        // Verificar si ya existe un usuario con ese correo
        const usuarioExistente = await Usuario.findOne({ email: emailNormalizado })
        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'Ya existe un usuario registrado con ese email'
            })
        }

        // Encriptar la contraseña antes de guardar en la base de datos
        const passwordEncriptada = await bcrypt.hash(password, 10)

        const nuevoUsuario = await Usuario.create({
            nombre: nombre.trim(),
            email: emailNormalizado,
            password: passwordEncriptada
        })

        // Responder 201 sin incluir la contraseña en ningún formato
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'Ya existe un usuario registrado con ese email'
            })
        }
        res.status(500).json({
            mensaje: 'Error al registrar el usuario',
            error: error.message
        })
    }
}

// POST /auth/login - Iniciar sesión y obtener token de JWT
const loginUsuario = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validar que lleguen email y password
        if (
            !email || typeof email !== 'string' || !email.trim() ||
            !password || typeof password !== 'string' || !password.trim()
        ) {
            return res.status(400).json({
                mensaje: 'Los campos email y password son obligatorios'
            })
        }

        const emailNormalizado = email.trim().toLowerCase()
        const usuario = await Usuario.findOne({ email: emailNormalizado })

        // Mismo mensaje de error (401) para no revelar si el correo existe
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        const passwordValida = await bcrypt.compare(password, usuario.password)
        if (!passwordValida) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Generar token JWT con expiración de 1 hora
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al iniciar sesion',
            error: error.message
        })
    }
}

module.exports = {
    registrarUsuario,
    loginUsuario
}