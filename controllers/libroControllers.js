//Acceso a la BD mysql/promise
const db = require('../config/db')

//Métodos exportados
//req require (solicitud)
//res response (respuesta)

//Crear
exports.crearLibro = async (req, res) =>{
  //1. Recepcionar los datos
  const {titulo, autor, num_paginas, categoria}= req.body

  //Validacion de backend
  if (!titulo || !autor || !num_paginas || !categoria){
   return res.status(400).json({mensaje: 'Falta completar los campos'})
  }

  //3. Estructura la consulta ....? = comodin (tiene un indice, similar a un array)
  const sql = "INSERT INTO libros (titulo, autor, num_paginas, categoria) VALUES (?,?,?,?)"

  //4. Transaccion
  try{
    //5. Ejecutamos la consulta
    const result = await db.query(sql, [titulo, autor, num_paginas, categoria])

    //6. Entregar un resultado (PK)
    res.status(201).json({
      id: result.insertId,
      mensaje: 'Registrado correctamente'
    })

  }catch(e){
    console.error(e)
    res.status(500).json({mensaje: 'Error interno del servidor'})
  }
}

//Listar
exports.obtenerLibro = async (req, res) => {
 //1.Preparar consulta
  const sql = "SELECT id, titulo, autor, num_paginas, categoria FROM libros"
//2. Transaccion
try{
  //3.Deserializacion - PRIMER VALOR DEL ARREGLO
  const [libros] = await db.query(sql)
  //4. Enviamos los resultados
  res.status(200).json(libros)
}catch(e){
  console.error(e)
  res.status(500).json({mensaje: 'Error interno del servidor'})

}
}

//Buscar por ID
exports.obtenerLibroPorId = async (req, res) => {
  //1. Obteniendo el ID desde la URL
  //.params => http//miweb.com/api/modulo/7
  const {id} = req.params
 //2.Preparar consulta
  const sql = "SELECT id, titulo, autor, num_paginas, categoria FROM libros WHERE id = ?"

//3. Transaccion
try{
  //4.Deserializacion - PRIMER VALOR DEL ARREGLO
  const [libros] = await db.query(sql, [id])
//5. Validacion
  //No encontramos el libro con el ID enviado
  if(libros.length == 0){
    //Cuando se ejecuta "return" se FINALIZA  el metodo 
    return res.status(404).json({mensaje: 'No encontramos el libro'})
  }

  //6. Enviamos los resultados
  res.status(200).json(libros[0])
}catch(e){
  console.error(e)
  res.status(500).json({mensaje: 'Error interno del servidor'})

}
}

//Actualizar 
exports.actualizarLibro = async (req, res) => {
//Necesitamos parametro
const {id} = req.params

//Leer un json body
const{titulo, autor, num_paginas, categoria} = req.body

//Validacion => ES OBLIGATORIO QUE ALMENOS UNO
  if (!titulo && !autor && !num_paginas && !categoria){
   return res.status(400).json({mensaje: 'Falta completar los campos'})
  }

  //Algoritmo eficiente de actualizacion
  //NO SE HARA => UPDATE libros SET titulo = ?, autor = ?, num_paginas = ?, categoria = ? WHERE id ?
  //SE DESARROLLARÁ => UPDATE libros SET titulo = ? WHERE id = ? 
  let sqlParts = [] // campos que sufriran actualizacion
  let values = [] //valores para los campos

  if (titulo){
    sqlParts.push('titulo = ?')
    values.push(titulo)
  }

  if (autor){
    sqlParts.push('autor = ?')
    values.push(autor)
  }
  if (num_paginas){
    sqlParts.push('num_paginas = ?')
    values.push(num_paginas)
  }
  if (categoria){
    sqlParts.push('categoria = ?')
    values.push(categoria)
  }

  if (sqlParts.length == 0){
    return res.status(400).json({mensaje: 'No hay datos por actualizar'})
  }

    values.push(id)
    const sql = `UPDATE libros SET ${sqlParts.join(', ')} WHERE id = ?`
  
    try{
      const [result] = await db.query(sql, values)

      if (result.affectedRows === 0){
        return res.status(404).json({mensaje:'No encontramos el libro con el ID'})
      }

      res.status(200).json({mensaje: 'Actualizado correctamente'})
    }
    catch(e){
      console.error(e)
      res.status(500).json({mensaje: 'Error interno del servidor'})
    }
  }


//Eliminar
exports.eliminarLibro = async (req, res) =>{
    const {id} = req.params
    const sql = "DELETE FROM libros WHERE id = ?" //DELETE ES IRRESVERSIBLE
    try{
      const [result] = await db.query(sql, [id])

      if (result.affectedRows === 0){
        return res.status(404).json({mensaje: 'Libro no encontrado para eliminar'})
      }

      res.status(200).json({mensaje: 'Eliminado correctamente'})
    }catch(e){
      console.error(e)
      res.status(500).json({mensaje: 'Error interno del servidor'})
    }
  }