const fs = require('fs');
const path = require('path');
const data = require('../utils/globalAviationData');

const toRemove = [
  'NAN', 'POM', 'NOU', 'SPN', // Oceania islands
  'MRU', 'SEZ', 'MLE', 'RUN', // Indian Ocean
  'HNL', 'PPT', 'GUM',        // Pacific Ocean
  'KEF', 'PDL', 'BDA', 'SID', // Atlantic Ocean
  'LYR', 'BOO'                // Arctic
];

const newAirports = data.globalAirports.filter(a => !toRemove.includes(a.code));
const newAirlines = data.globalAirlines; 

const updatedAirportsCode = `const globalAirports = ${JSON.stringify(newAirports, null, 2)};`;
const updatedAirlinesCode = `const globalAirlines = ${JSON.stringify(newAirlines, null, 2)};`;

const fileContent = fs.readFileSync(path.join(__dirname, '../utils/globalAviationData.js'), 'utf8');

let newFileContent = fileContent.replace(/const globalAirports = \[[\s\S]*?\];/, updatedAirportsCode);
newFileContent = newFileContent.replace(/const globalAirlines = \[[\s\S]*?\];/, updatedAirlinesCode);

fs.writeFileSync(path.join(__dirname, '../utils/globalAviationData.js'), newFileContent, 'utf8');
console.log('Successfully removed remote ocean/island airports');
