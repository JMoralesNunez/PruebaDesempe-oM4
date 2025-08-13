const db = require('../database/conection.js');

class transactionController{
    constructor(){
    }
    get(req, res){
        try {
            db.query(`SELECT * FROM transactions;`,
                (err, response) => {
                    if (err) {
                        throw err.message
                    } else {
                        res.json(response)
                    }
                }
            )
        } catch (error) {
            throw error
        }
    }
    getDetails(req, res) {
        const { id } = req.params;
        try {
            db.query(`SELECT * FROM transactions WHERE transaction_number = ?;`,
                [id], 
                (err, response) => {
                    if (err) {
                        throw err.message
                    } else {
                        res.json(response)
                    }
                }
            )
        } catch (error) {
            throw error
        }
    }
    post(req, res) {
        try {
            const { transaction_number, date, amount, state, type, invoice_number, id_client } = req.body;
            db.query(`INSERT INTO transactions
                    (transaction_number, date, amount, state, type, invoice_number, id_client)
                    VALUES(?, ?, ?, ?, ?, ?, ?);`,
                [transaction_number, date, amount, state, type, invoice_number, id_client], 
            (err, rows)=>{
                if (err) {
                    throw err.message
                } else {
                    res.json({ message: 'Transaction added', data: rows });
                }
            })
        } catch (error) {
            throw error
        }
    }
}

module.exports = new transactionController();