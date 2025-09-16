import BaseSQLModel from './base.js';

class UserModel extends BaseSQLModel {
  constructor() {
    super('users'); // tabeli nimi
  }

  async findByUsername(username) {
    const query = `SELECT * FROM ${this.tableName} WHERE username = ?`;
    const results = await this.executeQuery(query, [username]);
    return results[0];
  }

  async findByEmail(email) {
    const query = `SELECT * FROM ${this.tableName} WHERE email = ?`;
    const results = await this.executeQuery(query, [email]);
    return results[0];
  }
}

export default UserModel;
