const db = require('../config/db');

class Dress {
  static async getAll() {
    const [rows] = await db.query('SELECT * FROM dresses ORDER BY created_at DESC');
    return rows;
  }

  static async getById(id) {
    const [rows] = await db.query('SELECT * FROM dresses WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { name, price, size, image, description } = data;
    const [result] = await db.query(
      'INSERT INTO dresses (name, price, size, image, description) VALUES (?, ?, ?, ?, ?)',
      [name, price, size, image, description]
    );
    return result.insertId;
  }

  static async update(id, data) {
    const { name, price, size, image, description } = data;
    const [result] = await db.query(
      'UPDATE dresses SET name = ?, price = ?, size = ?, image = ?, description = ? WHERE id = ?',
      [name, price, size, image, description, id]
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await db.query('DELETE FROM dresses WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Dress;
