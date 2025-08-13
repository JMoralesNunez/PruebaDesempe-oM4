CREATE TABLE clients(
	national_id INT PRIMARY KEY,
	fullname VARCHAR(70) NOT NULL,
	address TEXT NOT NULL,
	phone VARCHAR(45) NULL,
	email VARCHAR(75) NOT NULL UNIQUE 
)

CREATE TABLE invoices(
	invoice_number VARCHAR(45) PRIMARY KEY,
	platform ENUM("Nequi","Daviplata") NOT NULL,
	billing_period DATE NOT NULL,
	billing_amount DECIMAL(10,2) NOT NULL,
	billing_paid DECIMAL(10,2) NULL,
	id_client INT,
	FOREIGN KEY (id_client) REFERENCES clients(national_id) ON DELETE SET NULL 
)

CREATE TABLE transactions(
	transaction_number VARCHAR(45) PRIMARY KEY,
	date DATE NOT NULL,
	amount DECIMAL(10,2) NOT NULL,
	state ENUM("completed", "pending", "failed"),
	type VARCHAR(45),
	invoice_number VARCHAR(45),
	id_client INT,
	FOREIGN KEY (invoice_number) REFERENCES invoices(invoice_number) ON DELETE SET NULL,
	FOREIGN KEY (id_client) REFERENCES clients(national_id) ON DELETE SET NULL 
)