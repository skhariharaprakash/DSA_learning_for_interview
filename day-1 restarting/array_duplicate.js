const arr = [1, 2, 3, 1];

function array_duplicate(arr) {
  const seen = new Set();

  for (let num of arr) {
    if (seen.has(num)) {
      return true;
    }
    seen.add(num);
  }

  return false;
}

console.log(array_duplicate(arr));
