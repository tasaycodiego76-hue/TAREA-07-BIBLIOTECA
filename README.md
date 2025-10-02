# Procedimientos 
1. Clonar el repositorio
git clone https://...
2. 📚 Restaurar la BD
```sql
CREATE DATABASE biblioteca;
use biblioteca;

CREATE TABLE libros (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    titulo      VARCHAR(150) NOT NULL,
    autor       VARCHAR(100) NOT NULL,
    num_paginas INT NOT NULL,
    categoria   VARCHAR(50) NOT NULL
);
```

3.Abrir el proyecto _biblioteca_ en VSCode

4. Abrir la terminal **CTRL + Ñ** escribir: 
```
npm install
```
Se ejecutara la instalacion de todas las dependencias definidas en **package.json**

5. Crear e Ingresar los parametros en el archivo **.env**

6. Ejecutar el servidor (_nodemon)
```
nodemon server
```

7. Verificar cada verbo (GET/POST/PUT/DELETE) utilizando PostMan, ThunderClient

# 📖 GET-Listar todos los libros
```
GET http://localhost:3000/api/libros
```
# 🔍 GET - Obtener libro por ID
```
GET http://localhost:3000/api/libros/1
```
# ➕ POST - Crear nuevo libro
POST http://localhost:3000/api/libros
```

{
  "titulo": "Cálculo Diferencial",
  "autor": "Pedro Sánchez",
  "num_paginas": 380,
  "categoria": "matemática"
}
```
# ✏️ PUT - Actualizar libro
PUT https://localhost:3000/api/libros/1 
```
{
  "num_paginas": 450,
  "categoria": "informática"
}
```

# 🗑️ DELETE - Eliminar libro
```
DELETE http://localhost:3000/api/libros/1
```

8. 📁 Estructura del Proyecto
```
TAREA_BIBLIOTECA/
├── config/
│   └── db.js                 # Configuración de conexión a MySQL
├── controllers/
│   └── libroControllers.js   # Lógica de negocio (CRUD)
├── node_modules/             # Dependencias (generado por npm install)
├── routes/
│   └── libroRoutes.js        # Definición de rutas
├── .env                      # Variables de entorno
├── .gitignore               # Archivos ignorados por Git
├── package.json             # Dependencias del proyecto
├── server.js                # Servidor principal
└── README.md                # Documentación
```
9. 🛠️ Tecnologías Utilizadas

```
Node.js - Entorno de ejecución
Express - Framework web
MySQL2 - Driver para MySQL con soporte de promesas
Dotenv - Gestión de variables de entorno
Nodemon - Reinicio automático del servidor
```