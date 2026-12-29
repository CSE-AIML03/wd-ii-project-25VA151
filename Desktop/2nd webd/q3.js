class Product {
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = price;
    }

    // Instance method
    getDiscountedPrice(discount) {
        return this.price - (this.price * discount / 100);
    }

    // Display method
    display() {
        console.log("Product ID:", this.productId);
        console.log("Product Name:", this.productName);
        console.log("Price:", this.price);
    }

    // Static method
    static compareProducts(p1, p2,p3) {
        if (p1.price > p2.price) {
            console.log(p1.productName + " has the higher price.");
        } 
        else if (p2.price > p1.price) {
            console.log(p2.productName + " has the higher price.");
        } 
        else {
            console.log("Both products have the same price.");
        }
    }
}


// Derived class
class Electronics extends Product {
    constructor(productId, productName, price, warranty) {
        super(productId, productName, price);
        this.warranty = warranty;
    }

    // Overriding display()
    display() {
        console.log("Product ID:", this.productId);
        console.log("Product Name:", this.productName);
        console.log("Price:", this.price);
        console.log("Warranty:", this.warranty, "years");
    }
}


// Creating Product objects
let p1 = new Product(101, "Shoes", 2000);
let p2 = new Product(102, "Bag", 3000);

// Creating Electronics object
let e1 = new Electronics(103, "Laptop", 60000, 2);

console.log("Product 1:");
p1.display();

console.log("\nDiscounted Price:", p1.getDiscountedPrice(10));

console.log("\nProduct 2:");
p2.display();

console.log("\nComparing Products:");
Product.compareProducts(p1, p2);

console.log("\nElectronics:");
e1.display();

console.log("\nDiscounted Electronics Price:",
    e1.getDiscountedPrice(15)
);