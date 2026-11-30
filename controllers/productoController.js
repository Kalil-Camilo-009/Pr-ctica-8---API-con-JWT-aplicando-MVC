const Producto = require('../models/Producto')

// Función auxiliar para validar que nombre, descripcion y precio sean obligatorios
function Los_Campos_son_Obligatorios(nombre, descripcion, precio) {
    return (
        !nombre ||
        typeof nombre !== 'string' ||
        !nombre.trim() ||
        !descripcion ||
        typeof descripcion !== 'string' ||
        !descripcion.trim() ||
        precio === undefined ||
        precio === null ||
        precio === '' ||
        Number.isNaN(Number(precio))
    )
}

// GET /productos - Listar todos los productos desde MongoDB
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.status(200).json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
}

// GET /productos/:id - Obtener un producto por su _id
const obtenerProductoPorId = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

// POST /productos - Crear un nuevo producto en MongoDB
const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (Los_Campos_son_Obligatorios(nombre, descripcion, precio)) {
            return res.status(400).json({
                mensaje: 'Los campos nombre, descripcion y precio son obligatorios'
            })
        }

        const nuevoProducto = await Producto.create({
            nombre: nombre.trim(),
            descripcion: descripcion.trim(),
            precio: Number(precio)
        })

        res.status(201).json(nuevoProducto)
    } catch (error) {
        res.status(400).json({
            mensaje: 'No se pudo crear el producto',
            error: error.message
        })
    }
}

// PUT /productos/:id - Actualizar un producto existente en MongoDB
const actualizarProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (Los_Campos_son_Obligatorios(nombre, descripcion, precio)) {
            return res.status(400).json({
                mensaje: 'Los campos nombre, descripcion y precio son obligatorios'
            })
        }

        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            {
                nombre: nombre.trim(),
                descripcion: descripcion.trim(),
                precio: Number(precio)
            },
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        res.status(400).json({
            mensaje: 'Id no valido o datos invalidos',
            error: error.message
        })
    }
}

// DELETE /productos/:id - Eliminar un producto de MongoDB
const eliminarProducto = async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}