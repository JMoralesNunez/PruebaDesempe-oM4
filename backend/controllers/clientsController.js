const db = require('../database/conection.js');

class ClientController{
    constructor(){
    }
    get(req, res){
        try {
            db.query(`SELECT * FROM clients;`,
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
            db.query(`SELECT * FROM clients WHERE national_id = ?;`,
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
            const { national_id, fullname, address, phone, email } = req.body;
            db.query(`INSERT INTO clients
                    (national_id, fullname, address, phone, email)
                    VALUES(?, ?, ?, ?, ?);`,
                [national_id, fullname, address, phone, email], 
            (err, rows)=>{
                if (err) {
                    throw err.message
                } else {
                    res.json({ message: 'Client Added', data: rows });
                }
            })
        } catch (error) {
            throw error
        }
    }
    update(req, res) {
        const { id } = req.params;
        try {
            const { fullname, address, phone, email } = req.body;
            db.query(`UPDATE clients SET
                        fullname=?,
                        address=?,
                        phone=?,
                        email=?
                        WHERE national_id=?;`,
                        [fullname, address, phone, email, id],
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
            db.query(`DELETE FROM clients WHERE national_id=?;`,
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

module.exports = new ClientController();