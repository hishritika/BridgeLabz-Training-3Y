let menu = [
    { name: "Burger", price: 120 },
    { name: "Pizza", price: 250 },
    { name: "Pasta", price: 180 },
    { name: "Sandwich", price: 100 },
    { name: "Coffee", price: 80 }
];

function calculateBill(orderItems) {
    try {
        let priceList = orderItems.map(function (itemName) {
            let itemPrice = null;

            for (let i = 0; i < menu.length; i++) {
                if (menu[i].name === itemName) {
                    itemPrice = menu[i].price;
                    break;
                }
            }

            if (itemPrice === null) {
                throw new Error("Invalid item ordered: " + itemName);
            }

            return itemPrice;
        });

        let total = priceList.reduce(function (sum, price) {
            return sum + price;
        }, 0);

        console.log("Order Items: " + orderItems.join(", "));
        console.log("Total Bill: Rs. " + total);
    } catch (error) {
        console.log("Order Failed -> " + error.message);
    }
}

// Valid order
calculateBill(["Burger", "Pizza", "Coffee"]);

// Invalid order
calculateBill(["Burger", "Momos"]);