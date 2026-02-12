const path = require('path');
const fsUtils = require('../fs-utils');

module.exports = {
  ...fsUtils,
  projectRoot: process.cwd(),
  joinPath: (...segments) => path.join(...segments)
};
