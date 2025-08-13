export const showTable = {
    client(){
        document.getElementById('clientCard').classList.remove('d-none')
        document.getElementById('invoiceCard').classList.add('d-none')
        document.getElementById('transactionsCard').classList.add('d-none')
    },
    invoice(){
        document.getElementById('invoiceCard').classList.remove('d-none')
        document.getElementById('clientCard').classList.add('d-none')
        document.getElementById('transactionsCard').classList.add('d-none')
    },
    transaction(){
        document.getElementById('transactionsCard').classList.remove('d-none')
        document.getElementById('invoiceCard').classList.add('d-none')
        document.getElementById('clientCard').classList.add('d-none')
    }
}