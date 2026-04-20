const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json()); // To parse JSON bodies

// Create a MySQL connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'alumni_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test Database connection
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Error connecting to MySQL database:', err.message);
        if (err.code === 'ER_BAD_DB_ERROR') {
             console.error('The database "alumni_db" does not exist. Please run the setup SQL commands in MySQL Workbench.');
        } else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
             console.error('Access denied for user. Please check your username and password in the .env file.');
        }
    } else {
        console.log('Successfully connected to MySQL database!');
        connection.release();
    }
});

// API Endpoint to handle frontend form sync
app.post('/api/alumni/sync', (req, res) => {
    // Destructure the payload received from the frontend
    const {
        company,
        role,
        start_year,
        industry,
        event_interest,
        availability,
        bio_notes
    } = req.body;

    // Basic validation to ensure required fields aren't missing
    if (!company || !role || !start_year || !industry || !event_interest || !availability) {
         return res.status(400).json({ success: false, message: 'Missing required sync parameters.' });
    }

    // SQL query to insert the data
    const query = `
        INSERT INTO user_engagements 
        (company, role, start_year, industry, event_interest, availability, bio_notes) 
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [company, role, parseInt(start_year), industry, event_interest, availability, bio_notes || null];

    pool.query(query, values, (error, results) => {
        if (error) {
            console.error('Error executing query:', error);
            return res.status(500).json({ success: false, message: 'Database Matrix Synchronization Failed.', error: error.message });
        }

        console.log(`Successfully synced record with ID: ${results.insertId}`);
        res.status(200).json({ 
            success: true, 
            message: 'Ecosystem Sync Successful! Data securely stored in MySQL.',
            recordId: results.insertId
        });
    });
});

// Start the server
app.listen(port, () => {
    console.log(`🚀 Nexus API Server running on http://localhost:${port}`);
    console.log(`   Waiting for payload sync...`);
});
