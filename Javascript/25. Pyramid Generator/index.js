function pyramid(char, rows, upsideDown) {
  let result = "";

  for (let i = 0; i < rows; i++) {
    let spaces = upsideDown ? i : rows - i - 1;
    let count = upsideDown ? 2 * (rows - i) - 1 : 2 * i + 1;

    result += " ".repeat(spaces) + char.repeat(count) + "\n";
  }

  return "\n" + result;
}
