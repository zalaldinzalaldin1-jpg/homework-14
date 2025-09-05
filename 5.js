class Circle {
  constructor(radius) {
    this.radius = radius;
  }
  getArea() {
    return Math.PI * this.radius ** 2;
  }

  getPerimeter() {
    return 2 * Math.PI * this.radius;
  }
}
const circle1 = new Circle(5);
console.log("1-Aylana:");
console.log("Yuza:", circle1.getArea().toFixed(2)); 
console.log("Perimetri:", circle1.getPerimeter().toFixed(2));
const circle2 = new Circle(10);
console.log("\n2-Aylana:");
console.log("Yuza:", circle2.getArea().toFixed(2));
console.log("Perimetri:", circle2.getPerimeter().toFixed(2));
const circle3 = new Circle(2.5);
console.log("\n3-Aylana:");
console.log("Yuza:", circle3.getArea().toFixed(2)); 
console.log("Perimetri:", circle3.getPerimeter().toFixed(2)); 
