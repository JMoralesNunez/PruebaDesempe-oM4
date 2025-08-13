import { CLIENT_API, INVOICE_API, TRANS_API } from "../API/url.js";
import { setInvoiceId, getInvoiceId } from "../global/invoiceGlobal.js";




export const invoiceModals = {
    async open(id = null) {
        const invoiceNumber = document.getElementById('invoiceNumber')
        const platform = document.getElementById('platform')
        const invoiceDate = document.getElementById('invoiceDate')
        const billingAmount = document.getElementById('billingAmount')
        const billingPaid = document.getElementById('billingPaid')
        const client = document.getElementById('invoiceClient')
        if (id) {
            //Edit mode
            try {
                const res = await fetch(INVOICE_API + id)
                const [invoice] = await res.json()
                setInvoiceId(id)
                const invoiceID = getInvoiceId()
                console.log(invoiceID);
                document.getElementById("invoiceTitle").textContent = "Editar Factura"
                invoiceNumber.value = invoice.invoice_number
                platform.value = invoice.platform;
                invoiceDate.value = invoice.billing_period;
                billingAmount.value = invoice.billing_amount;
                billingPaid.value = invoice.billing_paid
                client.value = invoice.id_client
            } catch (error) {
                console.log(error);
            }
        } else {
            //Add mode
            setInvoiceId(null)
            const invoiceID = getInvoiceId()
            console.log(invoiceID);
            document.getElementById("invoiceTitle").textContent = "Añadir Factura"
            invoiceNumber.value = ""
            platform.value = ""
            invoiceDate.value = ""
            billingAmount.value = ""
            billingPaid.value = ""
            client.value = ""
        }
        const invoiceModal = document.getElementById("invoiceModal");
        invoiceModal.showModal()
    },
    close() {
        const invoiceModal = document.getElementById("invoiceModal");
        invoiceModal.close()
    }
}