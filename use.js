const path = require('path');
const { sortStringsIgnoreSpaces } = require('./modules/stringSorter');
const { loadUsers } = require('./modules/dataLoader');
const fsModule = require('./modules/fsModule');

async function main() {
  const { data: users, isLoading, error } = await loadUsers();

  if (isLoading) {
    console.log('Still loading users...');
    return;
  }

  if (error) {
    console.error('Error loading users:', error);
    return;
  }

  const names = users.map((u) => u.name);
  const sortedNames = sortStringsIgnoreSpaces(names);

  const emailByName = new Map(users.map((u) => [u.name, u.email]));

  const usersDir = path.join(process.cwd(), 'users');
  fsModule.createFolderSync(usersDir);

  const namesFile = path.join(usersDir, 'names.txt');
  const emailsFile = path.join(usersDir, 'emails.txt');

  const namesContent = sortedNames.join('\n');
  const emailsContent = sortedNames.map((name) => emailByName.get(name) || '').join('\n');

  fsModule.writeFileSync(namesFile, namesContent);
  fsModule.writeFileSync(emailsFile, emailsContent);

  console.log('Users written to:');
  console.log(' -', namesFile);
  console.log(' -', emailsFile);
}

main();
