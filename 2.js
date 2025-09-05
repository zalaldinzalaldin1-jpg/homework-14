function printPascalsTriangle(n) {
  let triangle = [];
  for (let i = 0; i < n; i++) {
    triangle[i] = [];
    for (let j = 0; j <= i; j++) {
      if (j === 0 || j === i) {
        triangle[i][j] = 1;
      } else {
        triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j];
      }
    }
  }

  for (let i = 0; i < n; i++) {
    let row = "";
    row += " ".repeat((n - i - 1) * 2); 
    for (let j = 0; j <= i; j++) {
      row += triangle[i][j] + "   "; 
    }
    console.log(row);
  }
}
printPascalsTriangle(5);
