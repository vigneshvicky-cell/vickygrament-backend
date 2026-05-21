const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

connection.connect((err) => {
  if (err) {
    switch (err.code) {
      case 'ECONNREFUSED':
        console.error('MySQL Error: Connection refused. Check if MySQL is running.');
        break;
      case 'ER_ACCESS_DENIED_ERROR':
        console.error('MySQL Error: Access denied. Check your DB_USER and DB_PASSWORD.');
        break;
      case 'ER_BAD_DB_ERROR':
        console.error('MySQL Error: Unknown database. Check your DB_NAME.');
        break;
      default:
        console.error('MySQL connection failed: ' + err.stack);
    }
    return;
  }
  console.log('MySQL Connected');
});

module.exports = connection;
