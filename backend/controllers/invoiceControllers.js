const db = require('../database/conection.js');

class invoiceController{
    constructor(){
    }
    get(req, res){
        try {
            db.query(`SELECT * FROM invoices;`,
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
            db.query(`SELECT * FROM invoices WHERE invoice_number = ?;`,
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
            const { invoice_number, platform, billing_period, billing_amount, billing_paid, id_client } = req.body;
            db.query(`INSERT INTO invoices
                    (invoice_number, platform, billing_period, billing_amount, billing_paid, id_client)
                    VALUES(?, ?, ?, ?, ?, ?);`,
                [invoice_number, platform, billing_period, billing_amount, billing_paid, id_client], 
            (err, rows)=>{
                if (err) {
                    throw err.message
                } else {
                    res.json({ message: 'Invoice added', data: rows });
                }
            })
        } catch (error) {
            throw error
        }
    }
    update(req, res) {
        const { id } = req.params;
        try {
            const { platform, billing_period, billing_amount, billing_paid, id_client } = req.body;
            db.query(`UPDATE invoices SET
                        platform=?,
                        billing_period=?,
                        billing_amount=?,
                        billing_paid=?,
                        id_client=?
                        WHERE invoice_number=?;`,
                        [platform, billing_period, billing_amount, billing_paid, id_client, id],
                        (err, data)=>{
                        if (err) {
                            throw err
                        } else {
                            res.json(data)
                        }
                    })
        } catch (error) {
            throw error
        }
    }
    delete(req, res) {
        const { id } = req.params;
        try {
            db.query(`DELETE FROM invoices WHERE invoice_number=?;`,
                [id],
                (err, data)=>{
                if (err) {
                    throw err
                } else {
                    res.json(data)
                }
            })
        } catch (error) {
            throw error
        }
    }
}

module.exports = new invoiceController();