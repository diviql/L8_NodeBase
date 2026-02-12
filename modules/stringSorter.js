function sortStringsIgnoreSpaces(strings) {
  return [...strings].sort((a, b) => {
    const aKey = a.replace(/\s+/g, '').toLowerCase();
    const bKey = b.replace(/\s+/g, '').toLowerCase();
    if (aKey < bKey) return -1;
    if (aKey > bKey) return 1;
    return 0;
  });
}

module.exports = {
  sortStringsIgnoreSpaces
};
