CREATE TABLE IF NOT EXISTS patients (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    age INTEGER,
    sex TEXT,
    mobile TEXT NOT NULL UNIQUE,
    address TEXT,
    createdAt TEXT
);

CREATE TABLE IF NOT EXISTS prescriptions (
    id TEXT PRIMARY KEY,
    patientId TEXT NOT NULL,
    medicines TEXT,
    notes TEXT,
    paymentAmount REAL,
    attachments TEXT,
    createdAt TEXT,
    FOREIGN KEY(patientId) REFERENCES patients(id)
);
