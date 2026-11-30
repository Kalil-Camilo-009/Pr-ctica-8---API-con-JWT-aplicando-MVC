const jwt = require('jsonwebtoken')

// Middleware para verificar que la petición incluya un token JWT válido
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // Validar que exista el encabezado y comience con 'Bearer '
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Acceso denegado: falta el token o el formato no es Bearer'
        })
    }

    const token = encabezado.split(' ')[1]

    try {
        const decodificado = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = decodificado
        next()
    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        })
    }
}

module.exports = verificarToken