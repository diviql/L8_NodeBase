const os = require('os');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

function getBasicOsInfo() {
  const networkInterfaces = os.networkInterfaces();

  return {
    platform: os.platform(),
    freeMemoryBytes: os.freemem(),
    freeMemoryGB: os.freemem() / (1024 ** 3),
    homeDir: os.homedir(),
    hostName: os.hostname(),
    networkInterfaces
  };
}

function printBasicOsInfo() {
  const info = getBasicOsInfo();
  console.log('=== Basic OS info ===');
  console.log('Platform:', info.platform);
  console.log('Free memory (bytes):', info.freeMemoryBytes);
  console.log('Free memory (GB):', info.freeMemoryGB.toFixed(2));
  console.log('Home directory:', info.homeDir);
  console.log('Host name:', info.hostName);
  console.log('Network interfaces:', Object.keys(info.networkInterfaces));
}

function hasMoreThan4GbFree() {
  const freeGB = os.freemem() / (1024 ** 3);
  return freeGB > 4;
}

function checkFreeMemory() {
  const freeGB = os.freemem() / (1024 ** 3);
  console.log('Free memory (GB):', freeGB.toFixed(2));
  if (freeGB > 4) {
    console.log('Your PC has more than 4GB of free memory.');
  } else {
    console.log('Warning: Your PC has 4GB or less of free memory.');
  }
}

function withAccessToOsInfo(callback) {
  const mode = process.env.ACCESS_MODE;
  if (mode === 'admin') {
    callback();
  } else {
    console.log('Access denied: ACCESS_MODE must be "admin" to view detailed OS info.');
  }
}

module.exports = {
  getBasicOsInfo,
  printBasicOsInfo,
  hasMoreThan4GbFree,
  checkFreeMemory,
  withAccessToOsInfo
};
