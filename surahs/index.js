const fs = require("fs")
const path = require('path');

const currentDirectory = __dirname;

const files = fs.readdirSync(currentDirectory);

const modules = {};
files.forEach(file => {
    if (file.endsWith('.js') && file !== 'index.js') { // Exclude the current script if desired
        const moduleName = path.basename(file, '.js');
        modules[moduleName] = require(path.join(currentDirectory, file));
    }
});

module.exports = modules