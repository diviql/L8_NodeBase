async function loadJson(url) {
  const result = {
    data: [],
    isLoading: true,
    error: null
  };

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const json = await response.json();
    result.data = json;
    result.isLoading = false;
    return result;
  } catch (err) {
    result.isLoading = false;
    result.error = err;
    return result;
  }
}

async function loadUsers() {
  return loadJson('https://jsonplaceholder.typicode.com/users');
}

module.exports = {
  loadJson,
  loadUsers
};
