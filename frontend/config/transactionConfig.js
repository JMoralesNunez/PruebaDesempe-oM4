import { CLIENT_API, INVOICE_API, TRANS_API } from "../API/url.js"



export const transactionControl = {
    async load() {
        const table = document.getElementById('transactionTable');
        table.innerHTML = "";
        const res = await fetch(TRANS_API)
        const transactions = await res.json();
        transactions.forEach(trans => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${trans.transaction_number}</td>
                <td>${trans.date}</td>
                <td>${trans.amount}</td>
                <td>${trans.state}</td>
                <td>${trans.type}</td>
                <td>${trans.invoice_number}</td>
                <td>${trans.id_client}</td>
            `;
            table.appendChild(row)
        });
    }
}