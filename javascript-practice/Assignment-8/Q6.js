let products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000, stock: 3 },
    { id: 2, name: "T-Shirt", category: "Clothing", price: 600, stock: 15 },
    { id: 3, name: "Mouse", category: "Electronics", price: 800, stock: 2 },
    { id: 4, name: "Notebook", category: "Stationery", price: 100, stock: 25 },
    { id: 5, name: "Jeans", category: "Clothing", price: 1500, stock: 4 },
    { id: 6, name: "Pen Set", category: "Stationery", price: 150, stock: 10 }
];

// 1. Get low stock products (stock less than 5)
function getLowStockProducts(productList) {
    return productList.filter(function (product) {
        return product.stock < 5;
    });
}

// 2. Sort products by price (low to high)
function sortProductsByPrice(productList) {
    return productList.slice().sort(function (a, b) {
        return a.price - b.price;
    });
}

// 3. Calculate total inventory value (price * stock)
function calculateTotalInventoryValue(productList) {
    return productList.reduce(function (total, product) {
        return total + (product.price * product.stock);
    }, 0);
}

// 4. Group products by category
function groupByCategory(productList) {
    return productList.reduce(function (grouped, product) {
        let category = product.category;

        if (!grouped[category]) {
            grouped[category] = [];
        }

        grouped[category].push(product);
        return grouped;
    }, {});
}

console.log("Low Stock Products:", getLowStockProducts(products));
console.log("Sorted By Price:", sortProductsByPrice(products));
console.log("Total Inventory Value: Rs.", calculateTotalInventoryValue(products));
console.log("Grouped By Category:", groupByCategory(products));