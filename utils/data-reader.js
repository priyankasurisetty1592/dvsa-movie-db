const fs = require('fs');
const yaml = require('yaml');


 // Read YAML file and return parsed data
function readYamlFile(filePath) {
  const fileContent = fs.readFileSync(filePath, 'utf8');
  return yaml.parse(fileContent);
}

// Read JSON file and return parsed data
function readJsonFile(filePath) {
  const fileContent = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContent);
}

module.exports = {
  readYamlFile,
  readJsonFile
};
