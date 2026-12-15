function smallestCommons(arr) {
  const range = [];
  arr.sort((a, b) => a - b);

  for (let i = arr[0]; i <= arr[1]; i++) {
    range.push(i);
  }

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }

  function lcm(a, b) {
    return (a * b) / gcd(a, b);
  }

  return range.reduce((multiple, num) => lcm(multiple, num));
}
