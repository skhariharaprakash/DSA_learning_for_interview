function pair_difference(arr, target) {
  let freq = {};

  for (let num of arr) {
    if (freq[target - num] !== undefined || freq[num + target] !== undefined) {
      return true;
    }
    freq[num] = true;
  }

  return false;
}

console.log(pair_difference([52, 26, 3, 4, 50, 80], 78));
