class Box {
  constructor(length, width, height) {
    this.length = length;
    this.width = width;
    this.height = height;
  }

  getVolume() {
    return this.length * this.width * this.height;
  }
}

function totalVolume(...boxes) {
  let total = 0;
  for (let box of boxes) {
    total += box.getVolume();
  }
  return total;
}
const box1 = new Box(2, 3, 4);   
const box2 = new Box(1, 1, 1);  
const box3 = new Box(5, 2, 2);  

const umumiyHajm = totalVolume(box1, box2, box3);
console.log("Umumiy qutilar hajmi:", umumiyHajm); 
