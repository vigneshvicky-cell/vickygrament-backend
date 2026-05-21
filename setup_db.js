const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || ''
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL server.');

  const dbName = process.env.DB_NAME || 'vicky_db';
  connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`, (err) => {
    if (err) {
      console.error('Error creating database: ' + err.message);
      connection.end();
      return;
    }
    console.log('Database created or already exists.');

    // Switch to the database
    connection.changeUser({ database: dbName }, (err) => {
      if (err) {
        console.error('Error switching database: ' + err.message);
        connection.end();
        return;
      }

      const createTableQuery = `
        CREATE TABLE IF NOT EXISTS dresses (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          price INT NOT NULL,
          size VARCHAR(50),
          image TEXT,
          description TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `;

      connection.query(createTableQuery, (err) => {
        if (err) {
          console.error('Error creating table: ' + err.message);
        } else {
          console.log('Table "dresses" created or already exists.');
        }
        connection.end();
      });
    });
  });
});
