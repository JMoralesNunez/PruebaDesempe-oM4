const fs = require('fs');
const csv = require('csv-parser');
const mysql = require('mysql2/promise');


const db = mysql.createPool({
    host: '168.119.183.3',
    port: 3307,
    user: 'root',
    password: 'g0tIFJEQsKHm5$34Pxu1',
    database: 'jhonatan_prueba'
});

const loadClients = document.getElementById('loadClients')
const loadInvoices = document.getElementById('loadInvoices')
const loadTransactions = document.getElementById('loadTransactions')

loadClients.addEventListener('click', ()=>{
    loadInvoices.classList.remove('d-none')
})


const loadCSV = {
    async clients() {
        try {
            const clients = [];
            fs.createReadStream('../csv/clients.csv')
                .pipe(csv())
                .on('data', (data) => {
                    clients.push(data);
                })
                .on('end', async () => {
                    for (const client of clients) {
                        const query = `
                    INSERT INTO clients
                    (national_id, fullname, address, phone, email)
                    VALUES(?, ?, ?, ?, ?);
                `;
                        const values = [
                            client.national_id,
                            client.fullname,
                            client.address,
                            client.phone,
                            client.email
                        ];
                        await db.query(query, values);
                    }
                    console.log(' Clients loaded to db.');
                    await db.end() // A falta de testear
                });
        } catch (err) {
            console.error('Error loading clients:', err);
        }
    },
    async invoices() {
        try {
            const invoices = [];
            fs.createReadStream('../csv/invoices.csv')
                .pipe(csv())
                .on('data', (data) => {
                    invoices.push(data);
                })
                .on('end', async () => {
                    for (const invoice of invoices) {
                        const query = `
                    INSERT INTO invoices
                    (invoice_number, platform, billing_period, billing_amount, billing_paid, id_client)
                    VALUES(?, ?, ?, ?, ?, ?);
                `;
                        const values = [
                            invoice.invoice_number,
                            invoice.platform,
                            invoice.billing_period,
                            invoice.billing_amount,
                            invoice.billing_paid,
                            invoice.client_idfk
                        ];
                        await db.query(query, values);
                    }
                    console.log(' Invoices loaded to db.');
                    await db.end() // A falta de testear
                });
        } catch (err) {
            console.error('Error loading invoices:', err);
        }
    },
    async transactions() {
        try {
            const transactions = [];
            fs.createReadStream('../csv/transactions.csv')
                .pipe(csv())
                .on('data', (data) => {
                    transactions.push(data);
                })
                .on('end', async () => {
                    for (const transaction of transactions) {
                        const query = `
                    INSERT INTO transactions
                    (transaction_number, date, amount, state, type, invoice_number, id_client)
                    VALUES(?, ?, ?, ?, ?, ?, ?);
                `;
                        const values = [
                            transaction.transaction_number,
                            transaction.date,
                            transaction.amount,
                            transaction.state,
                            transaction.type,
                            transaction.invoice_numberfk,
                            transaction.client_idfk
                        ];
                        await db.query(query, values);
                    }
                    console.log(' Transactions loaded to db.');
                    await db.end() // A falta de testear 
                });
        } catch (err) {
            console.error('Error loading transactions:', err);
        }
    }
}

// loadCSV.clients()
// loadCSV.invoices()
// loadCSV.transactions()

