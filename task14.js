
let cropType = "Rice";
let quantity = 100;
let grade = "A";
let highMoisture = false;
let lowDemand = true;

let pricePerKg = 0;
let total = 0;

switch (cropType) {
    case "Rice":
        pricePerKg = 150;
        break;

    case "Corn":
        pricePerKg = 100;
        break;

    case "Vegetables":
        pricePerKg = 80;
        break;
    default:
        console.log("Invalid Crop Type");
}

if (cropType == "Rice" || cropType == "Corn" || cropType == "Vegetables") {

    total = pricePerKg * quantity;

    if (grade == "A") {
        total = total + (total * 20 / 100);
    }
    else if (grade == "B") {
        total = total + (total * 10 / 100);
    }
    else if (grade == "C") {
        total = total - (total * 20 / 100);
    }
    else {
        console.log("Invalid Grade");
    }

    if (highMoisture == true) {
        total = total - (total * 10 / 100);
    }

    if (lowDemand == true) {
        total = total - (total * 10 / 100);
    }

    console.log("Crop Type:", cropType);
    console.log("Final Amount: Rs.", total);
}
