// this is hash map frequency map
function anagram(s, t) {
  if (s.length !== t.length) return false;

  let anagram = {};

  for (let i of s) {
    anagram[i] = (anagram[i] || 0) + 1;
  }

  for (let i of t) {
    if (!anagram[i]) return false;
    anagram[i]--;
  }

  return true;
}

console.log(anagram("anagram", "nagaram"));
