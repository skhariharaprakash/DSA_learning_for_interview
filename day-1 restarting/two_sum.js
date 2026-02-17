const num = [3, 7, 11, 15, 2];
const target = 9;

function two_sum(num, target) {
  for (let i = 0; i < num.length; i++) {
    for (let j = i + 1; j < num.length; j++) {
      if (num[i] + num[j] === target) {
        return [i, j];
      }
    }
  }
}

console.log(two_sum(num, target));

// hash map pattern

function twoSum(nums, target) {
  const map = {}; // number -> index

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map[complement] !== undefined) {
      return [map[complement], i];
    }

    map[nums[i]] = i;
  }
}
