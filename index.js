const dotenv = require('dotenv');
dotenv.config();

function printPersonalInfo() {
  const firstName = process.env.FIRST_NAME;
  const lastName = process.env.LAST_NAME;
  const groupNumber = process.env.GROUP_NUMBER;
  const groupListNumbers = process.env.GROUP_LIST_NUMBERS;
  const accessMode = process.env.ACCESS_MODE;

  console.log('=== Personal info from .env ===');
  console.log('First name:', firstName);
  console.log('Last name:', lastName);
  console.log('Group number:', groupNumber);
  console.log('Group list numbers:', groupListNumbers);
  console.log('Access mode:', accessMode);
}

printPersonalInfo();

module.exports = { printPersonalInfo };
