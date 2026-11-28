function Product(name, price) {
    this.name = name;
    this.price = price;
}

Product.prototype.applyDiscount = function (percent) {
    let discount = (this.price * percent) / 100;
    let finalPrice = this.price - discount;
    return finalPrice;
};

let product1 = new Product("Laptop", 50000);
let product2 = new Product("Headphones", 2000);
let product3 = new Product("Smartwatch", 4000);

console.log(product1.name + " - Original: Rs. " + product1.price + ", After 10% Discount: Rs. " + product1.applyDiscount(10));
console.log(product2.name + " - Original: Rs. " + product2.price + ", After 20% Discount: Rs. " + product2.applyDiscount(20));
console.log(product3.name + " - Original: Rs. " + product3.price + ", After 15% Discount: Rs. " + product3.applyDiscount(15));

