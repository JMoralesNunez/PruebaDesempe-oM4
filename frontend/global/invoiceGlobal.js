let currentInvoiceId = null

export function setInvoiceId(data) {
    currentInvoiceId = data;
}

export function getInvoiceId() {
    return currentInvoiceId    
}