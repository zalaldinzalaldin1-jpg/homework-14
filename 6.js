function squareNumber(n) {
  let digits = n.toString().split('');
  let squaredString = digits.map(digit => {
    let d = parseInt(digit);
    return (d * d).toString();
  }).join('');

  return parseInt(squaredString);
}
console.log(squareNumber(3221));
console.log(squareNumber(3219)); 
