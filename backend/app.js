const express = require('express');
const cors = require('cors');
const clientRoutes = require('./routes/clientRoutes.js');
const invoiceRoutes = require('./routes/invoiceRoutes.js');
const transactionRoutes = require('./routes/transactionRoutes.js');

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.json('Todo funcionando')
})


app.use('/clients', clientRoutes)
app.use('/invoices', invoiceRoutes)
app.use('/transactions', transactionRoutes)

app.listen(5000, () => {
    console.log("corriendo en servidor: http://localhost:5000/");
})