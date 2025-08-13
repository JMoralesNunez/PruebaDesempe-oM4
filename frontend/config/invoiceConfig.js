import { CLIENT_API, INVOICE_API } from "../API/url.js"
import { getInvoiceId, setInvoiceId } from "../global/invoiceGlobal.js";
import { invoiceModals} from "../modals/invoiceModal.js";




export const InvoiceControl = {
    async save() {
        const invoiceNumber = document.getElementById('invoiceNumber').value
        const platform = document.getElementById('platform').value
        const invoiceDate = document.getElementById('invoiceDate').value
        const billingAmount = document.getElementById('billingAmount').value
        const billingPaid = document.getElementById('billingPaid').value
        const client = document.getElementById('invoiceClient').value

        if (getInvoiceId()) {
            //Edit mode
            try {
                const res = await fetch(`${INVOICE_API}${getInvoiceId()}`, {
                    "method": 'PUT',
                    "headers": {
                        'Content-Type': 'application/json'
                    },
                    "body": JSON.stringify({
                        "invoice_number": invoiceNumber,
                        "platform": platform,
                        "billing_period": invoiceDate,
                        "billing_amount": billingAmount,
                        "billing_paid": billingPaid,
                        "id_client": client
                    })
                });
                const data = await res.json();
            } catch (error) {
                console.error('Error on PUT:', error);
            }
        } else {
            //Create mode
            setInvoiceId(null)
            try {
                const res = await fetch(INVOICE_API, {
                    "method": 'POST',
                    "headers": {
                        'Content-Type': 'application/json'
                    },
                    "body": JSON.stringify({
                        "invoice_number": invoiceNumber,
                        "platform": platform,
                        "billing_period": invoiceDate,
                        "billing_amount": billingAmount,
                        "billing_paid": billingPaid,
                        "id_client": client
                    })
                });
                const data = await res.json();
            } catch (error) {
                console.error('Error on POST:', error);
            }
        }
        this.load();
        invoiceModals.close()
        setInvoiceId(null)
    },
    async load() {
        const table = document.getElementById('invoiceTable');
        table.innerHTML = "";
        const res = await fetch(INVOICE_API)
        const invoices = await res.json();
        invoices.forEach(invoice => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${invoice.invoice_number}</td>
                <td>${invoice.platform}</td>
                <td>${invoice.billing_period}</td>
                <td>${invoice.billing_amount}</td>
                <td>${invoice.billing_paid}</td>
                <td>${invoice.id_client}</td>
                <td></td>
            `;
            const actionsCell = row.querySelector("td:last-child");
            const editBtn = document.createElement("button");
            editBtn.className = "btn btn-sm btn-warning me-1";
            editBtn.textContent = "Editar";
            editBtn.addEventListener("click", () => {
                invoiceModals.open(invoice.invoice_number);
            });
            const deleteBtn = document.createElement("button");
            deleteBtn.className = "btn btn-sm btn-danger";
            deleteBtn.type = "button"
            deleteBtn.textContent = "Eliminar";
            deleteBtn.addEventListener("click", () => {
                this.erase(invoice.invoice_number);
            })
            actionsCell.append(editBtn, deleteBtn);
            table.appendChild(row);
        });
    },
    async loadClientOptions() {
        const select = document.getElementById("invoiceClient");
        select.innerHTML = "";
        try {
            const res = await fetch(CLIENT_API);
            const client = await res.json();
            client.forEach(client => {
                const option = document.createElement("option");
                option.value = client.national_id;
                option.textContent = client.national_id;
                select.appendChild(option);
            });
        } catch (error) {
            console.error("Error loading clients", error);
        }
    },
    async erase(id) {
        try {
            const res = await fetch(`${INVOICE_API}${id}`, {
                "method": 'DELETE'
            });
            if (res.ok) {
                console.log('DELETE: data deleted');
            } else {
                console.error('DELETE failed');
            }
        } catch (error) {
            console.error('Error on DELETE:', error);
        }
        this.load();
    }
}