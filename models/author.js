import BaseSQLModel from './base.js';

class Authormodel extends BaseSQLModel {
  constructor() {
    super('author'); // Tabeli nimi
  }
}

export default Authormodel;