const fs = require('fs').promises;
const path = require('path');
const { Injectable } = require('@nestjs/common');

@Injectable()
class DisasterService {
  constructor() {
    this.filePath = path.join(process.cwd(), 'data.json');
  }

  async findAll() {
    try {
      const fileData = await fs.readFile(this.filePath, 'utf8');
      const parsedData = JSON.parse(fileData);
      return parsedData.disasters;
    } catch (error) {
      console.error('Could not read disasters file:', error);
      return [];
    }
  }
}

module.exports = { DisasterService };
