# ExpertSoft 

Backend del proyecto **ExpertSoft**, construido con **Node.js**, **Express** y **MySQL**.  
Incluye endpoints para clientes, facturas y transacciones. Además contiene loaders para importar datos desde CSV hacia la base de datos de foma manual en el backend.

---

## Requisitos previos

- Node.js (v16+ recomendado)
- MySQL (servidor y usuario con permisos)
- Git

---

## Instalación (desde cero)

1. Clona el repositorio:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd simulacro
   ```

2. Instala dependencias:
   ```bash
   npm install
   ```

3. Configura la base de datos MySQL:
   - Crea la base de datos (ejemplo):
     ```sql
     CREATE DATABASE dbventas;
     ```
   - Actualiza las credenciales de conexión en el archivo de configuración que uses (por ejemplo `config/db.js` o donde definas la conexión). Se recomienda usar variables de entorno:
     ```env
     DB_HOST=localhost
     DB_USER=tu_usuario
     DB_PASS=tu_password
     DB_NAME=dbventas
     DB_PORT=3306
     ```