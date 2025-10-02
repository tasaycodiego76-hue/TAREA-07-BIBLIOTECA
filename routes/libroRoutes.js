//RUTAS = acceso a los recursos
//Verbos:
//GET- Obtener, PUT = Actualizar, POST = crear, DELETE = Eliminar 
const express = require('express')

//Enrutador
const router = express.Router() //Enrutador

//Acceso = Crear, Listar, etc..
const libroController = require('../controllers/libroControllers')

//Definiendo rutas
router.post('/',libroController.crearLibro)

router.get('/',libroController.obtenerLibro)

router.get('/:id',libroController.obtenerLibroPorId)

router.put('/:id',libroController.actualizarLibro)

router.delete('/:id',libroController.eliminarLibro)


module.exports = router