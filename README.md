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
   git clone <https://github.com/JMoralesNunez/PruebaM4>
   ```

2. Instala dependencias:
   ```bash
   npm install
   ```

3. Configura la base de datos MySQL:
   - Crea la base de datos (ejemplo):
     ```sql
     CREATE DATABASE jhonatan_prueba;
     ```
   - Actualiza las credenciales de conexión en el archivo de configuración que vayas a usar (por ejemplo `backend/database/conection.js` o donde definas la conexión). 
     ```env
        host: '168.119.183.3',
        port: 3307,
        user: 'root',
        password: 'g0tIFJEQsKHm5$34Pxu1',
        database: 'jhonatan_prueba'
     ```

## Cargar datos iniciales desde CSV

El proyecto contiene el archivo backend/uploads/uploadCSV.js, donde se encuentran los métodos `clients`, `invoices`, `transactions` dentro del objeto loadCSV. Para ejecutar la carga inicial:

1. Abre `uploadCSV.js` y **descomenta** (en este orden) las importaciones de los loaders y las llamadas a las funciones. En `uploadCSV.js` verás bloques como:

```js
// loadCSV.clients()
// loadCSV.invoices()
// loadCSV.transactions()
```

Descomenta en orden las funciones anteriores, y despues de descomentar una función:

1. Ejecuta el servidor para que corran las cargas:
   ```bash
   node uploadCSV.js
   ```
   o (con recarga automática)
   ```bash
   npx nodemon uploadCSV.js
   ```

2. Observa la salida en consola: cuando las funciones terminen de insertar los datos desde los CSV, detén el servidor y **vuelve a comentar** (o elimina) las llamadas a las funciones en `uploadCSV.js`. Esto evita duplicar datos al iniciar el servidor de nuevo.
## Ejecutar el servidor (uso normal)

Modo desarrollo (con nodemon):
```bash
npx nodemon app.js
```

Modo normal:
```bash
node app.js
```

El servidor por defecto corre en:
```
http://localhost:5000/
```

---

## Endpoints principales

(Definidos en `app.js` con sus routers)
- `GET /clients` — Operaciones sobre clientes
- `GET /invoices` — Operaciones sobre facturas
- `GET /transactions` — Operaciones sobre transacciones



---

## Dependencias (extraídas de package.json)

- express
- cors
- mysql2
- csv-parser
- nodemon (dev)

Instaladas con:
```bash
npm install
```

# Front-end

Ve a frontend/index.html, abre el archivo index.html, presiona click derecho en cualquier parte del archivo y presiona la opción **'Open with live server'** y prueba el proyecto.
