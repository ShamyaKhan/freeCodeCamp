function smallestCommons(nums) {
  let result = 1;
  const num1 = nums[0] < nums[1] ? nums[0] : nums[1];
  const num2 = nums.filter((num) => num !== num1);

  for (let i = num1; i <= num2; i++) {
    result *= i;
  }

  return result;
}
