import { CLIENT_API, INVOICE_API, TRANS_API } from "../API/url.js";
import { InvoiceControl } from "../config/invoiceConfig.js";
import { setClientId, getClientId } from "../global/clientGlobal.js";



export const clientModals = {
    async open(id = null) {
        const nationalID = document.getElementById('clientID')
        const name = document.getElementById('clientName')
        const address = document.getElementById('clientAddress')
        const phone = document.getElementById('clientPhone')
        const email = document.getElementById('clientEmail')
        
        await InvoiceControl.loadClientOptions();

        if (id) {
            //Edit mode
            try {
                const res = await fetch(CLIENT_API + id)
                const [client] = await res.json()
                setClientId(id)
                const clientID = getClientId()
                console.log(clientID);
                document.getElementById("clientTitle").textContent = "Editar cliente"
                nationalID.value = client.national_id
                name.value = client.fullname;
                address.value = client.address;
                phone.value = client.phone;
                email.value = client.email
            } catch (error) {
                console.log(error);
            }
        } else {
            //Add mode
            setClientId(null)
            const clientID = getClientId()
            console.log(clientID);
            document.getElementById("clientTitle").textContent = "Añadir cliente"
            nationalID.value = ""
            name.value = ""
            address.value = ""
            phone.value = ""
            email.value = ""
        }
        const clientModal = document.getElementById("clientModal");
        clientModal.showModal()
    },
    close() {
        const clientModal = document.getElementById("clientModal");
        clientModal.close()
    }
}