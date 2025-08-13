import { CLIENT_API } from "../API/url.js"
import { getClientId, setClientId } from "../global/clientGlobal.js";
import { clientModals } from "../modals/clientModal.js";




export const clientControl = {
    async save() {
        const national_id = document.getElementById('clientID').value
        const name = document.getElementById('clientName').value
        const address = document.getElementById('clientAddress').value
        const phone = document.getElementById('clientPhone').value
        const email = document.getElementById('clientEmail').value

        if (getClientId()) {
            //Edit mode
            try {
                const res = await fetch(`${CLIENT_API}${getClientId()}`, {
                    "method": 'PUT',
                    "headers": {
                        'Content-Type': 'application/json'
                    },
                    "body": JSON.stringify({
                        "national_id": national_id,
                        "fullname": name,
                        "address": address,
                        "phone": phone,
                        "email": email
                    })
                });
                const data = await res.json();
            } catch (error) {
                console.error('Error on PUT:', error);
            }
        } else {
            //Create mode
            setClientId(null)
            try {
                const res = await fetch(CLIENT_API, {
                    "method": 'POST',
                    "headers": {
                        'Content-Type': 'application/json'
                    },
                    "body": JSON.stringify({
                        "national_id": national_id,
                        "fullname": name,
                        "address": address,
                        "phone": phone,
                        "email": email
                    })
                });
                const data = await res.json();
            } catch (error) {
                console.error('Error on POST:', error);
            }
        }
        this.load();
        clientModals.close()
        setClientId(null)
    },
    async load() {
        const table = document.getElementById('clientTable');
        table.innerHTML = "";
        const res = await fetch(CLIENT_API)
        const clients = await res.json();
        clients.forEach(client => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${client.national_id}</td>
                <td>${client.fullname}</td>
                <td>${client.address}</td>
                <td>${client.phone}</td>
                <td>${client.email}</td>
                <td></td>
            `;
            const actionsCell = row.querySelector("td:last-child");
            const editBtn = document.createElement("button");
            editBtn.className = "btn btn-sm btn-warning me-1";
            editBtn.textContent = "Editar";
            editBtn.addEventListener("click", () => {
                clientModals.open(client.national_id);
            });
            const deleteBtn = document.createElement("button");
            deleteBtn.className = "btn btn-sm btn-danger";
            deleteBtn.type = "button"
            deleteBtn.textContent = "Eliminar";
            deleteBtn.addEventListener("click", () => {
                this.erase(client.national_id);
            });
            actionsCell.append(editBtn, deleteBtn);
            table.appendChild(row);
        });
    },
    async erase(id) {
        try {
            const res = await fetch(`${CLIENT_API}${id}`, {
                "method": 'DELETE'
            });
            if (res.ok) {
                console.log('DELETE: Recurso eliminado');
            } else {
                console.error('DELETE falló');
            }
        } catch (error) {
            console.error('Error en DELETE:', error);
        }
        this.load();
    }
}