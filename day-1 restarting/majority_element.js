function majority_element(nums) {
  let freq = {};
  let max = 0;
  let value = 0;

  for (let i of nums) {
    freq[i] = (freq[i] || 0) + 1;
  }
  for (let i of nums) {
    if (freq[i] > max) {
      max = freq[i];
      value = i;
    }
  }
  return value;
}

console.log(
  majority_element([3, 3, 4, 2, 3, 3, 3, 4, 2, 4, 5, 2, 4, 6, 7, 4, 5, 4]),
);
// ################################################################################################################################################################################

// this is the correct method
function majorityElement(arr) {
  const freq = {};
  const n = arr.length;

  for (let num of arr) {
    freq[num] = (freq[num] || 0) + 1;

    if (freq[num] > n / 2) {
      return num;
    }
  }

  return -1;
}

console.log(majorityElement([3, 3, 4, 2, 3, 3, 3]));
