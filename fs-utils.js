const fs = require('fs');
const path = require('path');

const SERVICE_DIRS = ['node_modules', '.git', '.cursor'];
const SERVICE_FILES = ['package-lock.json'];

function writeFileAsync(filePath, content) {
  return fs.promises.writeFile(filePath, content, 'utf8');
}

function writeFileSync(filePath, content) {
  fs.writeFileSync(filePath, content, 'utf8');
}

function readFileAsync(filePath) {
  return fs.promises.readFile(filePath, 'utf8');
}

function readFileSync(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

async function replaceFileAsync(filePath, newContent) {
  await fs.promises.writeFile(filePath, newContent, 'utf8');
}

function replaceFileSync(filePath, newContent) {
  fs.writeFileSync(filePath, newContent, 'utf8');
}

function deleteFileAsync(filePath) {
  return fs.promises.unlink(filePath);
}

function deleteFileSync(filePath) {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

function cleanContent(content) {
  return content.replace(/[0-9]/g, '').toLowerCase();
}

async function cleanFileAsync(filePath) {
  const content = await readFileAsync(filePath);
  const cleaned = cleanContent(content);
  await writeFileAsync(filePath, cleaned);
}

function cleanFileSync(filePath) {
  const content = readFileSync(filePath);
  const cleaned = cleanContent(content);
  writeFileSync(filePath, cleaned);
}

async function copyFileAsync(srcPath, destPath) {
  const content = await readFileAsync(srcPath);
  await writeFileAsync(destPath, content);
}

function copyFileSync(srcPath, destPath) {
  const content = readFileSync(srcPath);
  writeFileSync(destPath, content);
}

function createFolderAsync(dirPath) {
  return fs.promises.mkdir(dirPath, { recursive: true });
}

function createFolderSync(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

async function deleteFolderAsync(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  await fs.promises.rm(dirPath, { recursive: true, force: true });
}

function deleteFolderSync(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  fs.rmSync(dirPath, { recursive: true, force: true });
}

function listAllProjectFilesSync(rootDir) {
  const result = [];

  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      const relName = entry.name;

      if (entry.isDirectory()) {
        if (SERVICE_DIRS.includes(relName)) continue;
        walk(fullPath);
      } else {
        if (SERVICE_FILES.includes(relName)) continue;
        result.push(fullPath);
      }
    }
  }

  walk(rootDir);
  return result;
}

async function listAllProjectFilesAsync(rootDir) {
  const result = [];

  async function walk(currentDir) {
    const entries = await fs.promises.readdir(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      const relName = entry.name;

      if (entry.isDirectory()) {
        if (SERVICE_DIRS.includes(relName)) continue;
        await walk(fullPath);
      } else {
        if (SERVICE_FILES.includes(relName)) continue;
        result.push(fullPath);
      }
    }
  }

  await walk(rootDir);
  return result;
}

// Delete all files and folders in project, except service files/folders
function clearProjectSync(rootDir) {
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(rootDir, entry.name);
    if (SERVICE_DIRS.includes(entry.name) || SERVICE_FILES.includes(entry.name)) {
      continue;
    }
    if (entry.isDirectory()) {
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      fs.unlinkSync(fullPath);
    }
  }
}

async function clearProjectAsync(rootDir) {
  const entries = await fs.promises.readdir(rootDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(rootDir, entry.name);
    if (SERVICE_DIRS.includes(entry.name) || SERVICE_FILES.includes(entry.name)) {
      continue;
    }
    if (entry.isDirectory()) {
      await fs.promises.rm(fullPath, { recursive: true, force: true });
    } else {
      await fs.promises.unlink(fullPath);
    }
  }
}

module.exports = {
  writeFileAsync,
  writeFileSync,
  readFileAsync,
  readFileSync,
  replaceFileAsync,
  replaceFileSync,
  deleteFileAsync,
  deleteFileSync,
  cleanFileAsync,
  cleanFileSync,
  copyFileAsync,
  copyFileSync,
  createFolderAsync,
  createFolderSync,
  deleteFolderAsync,
  deleteFolderSync,
  listAllProjectFilesAsync,
  listAllProjectFilesSync,
  clearProjectAsync,
  clearProjectSync,
  cleanContent
};
