class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicleDetails) {
        super(name, rating);
        this.vehicleDetails = vehicleDetails;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance === null || this.distance < 0) {
            throw new Error("Invalid distance! Please provide a valid positive distance.");
        }

        let ratePerKm = 15;
        let totalFare = this.distance * ratePerKm;
        return totalFare;
    }
}

let driver1 = new Driver("Vikram", 4.8, "Swift Dzire - DL01AB1234");
let rider1 = new User("Neha", 4.9);

// Valid trip
try {
    let trip1 = new Trip("Sector 18", "Cyber Hub", 12);
    let fare1 = trip1.calculateFare();
    console.log("Driver: " + driver1.name + " (" + driver1.vehicleDetails + ")");
    console.log("Rider: " + rider1.name);
    console.log("Trip: " + trip1.fromLocation + " to " + trip1.toLocation + " | Fare: Rs. " + fare1);
} catch (error) {
    console.log("Trip Error: " + error.message);
}

// Invalid trip (negative distance)
try {
    let trip2 = new Trip("Airport", "Connaught Place", -5);
    let fare2 = trip2.calculateFare();
    console.log("Fare: Rs. " + fare2);
} catch (error) {
    console.log("Trip Error: " + error.message);
}

// Invalid trip (distance not provided)
try {
    let trip3 = new Trip("Noida", "Gurgaon");
    let fare3 = trip3.calculateFare();
    console.log("Fare: Rs. " + fare3);
} catch (error) {
    console.log("Trip Error: " + error.message);
}