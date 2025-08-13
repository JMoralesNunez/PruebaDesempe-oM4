import { clientControl } from "./config/clientConfig.js";
import { InvoiceControl } from "./config/invoiceConfig.js";
import { transactionControl } from "./config/transactionConfig.js";
import { clientModals } from "./modals/clientModal.js";
import { invoiceModals } from "./modals/invoiceModal.js";
import { showTable } from "./tables/tables.js";



document.addEventListener('DOMContentLoaded', ()=>{
    clientControl.load()
    InvoiceControl.load()
    transactionControl.load()
})

//DOM de tablas
document.getElementById('clientSection').addEventListener('click', ()=>{showTable.client()})
document.getElementById('receiptSection').addEventListener('click', ()=>{showTable.invoice()})
document.getElementById('transactionSection').addEventListener('click', ()=>{showTable.transaction()})

//Client Modals
document.getElementById('addClientBtn').addEventListener('click', (e)=>{
    e.preventDefault()
    clientModals.open()
})
document.getElementById('closeClientDialog').addEventListener('click', ()=>{
    clientModals.close()
})
document.getElementById('saveClientChanges').addEventListener('click', ()=>{
    clientControl.save()
})

//Invoice Modals
document.getElementById('addInvoiceBtn').addEventListener('click', (e)=>{
    e.preventDefault()
    invoiceModals.open()
})
document.getElementById('closeInvoiceDialog').addEventListener('click', ()=>{
    invoiceModals.close()
})
document.getElementById('saveInvoiceChanges').addEventListener('click', ()=>{
    InvoiceControl.save()
})
