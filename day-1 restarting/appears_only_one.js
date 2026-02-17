function only_one(nums) {
  let freq = {};

  for (let i of nums) {
    freq[i] = (freq[i] || 0) + 1;
  }

  for (let i of nums) {
    if (freq[i] === 1) {
      return i;
    }
  }
}

console.log(only_one([4, 1, 2, 1, 2, 4, 5]));
