// Acceso a datos
require('dotenv').config()

// Administrador de la BD con promesas
const mysql = require('mysql2/promise')

// Pool de conexiones
const pool = mysql.createPool({
  host: process.env.DB_HOST, 
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT
})

// Exportar para usar en otras partes
module.exports = pool
