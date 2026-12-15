let vehicleType = "Car";
let engineProblem = true;
let spareParts = true;
let warranty = false;

let serviceCost = 0;

switch (vehicleType) {
    case "Car":
        serviceCost = 5000;
        break;

    case "Bike":
        serviceCost = 2000;
        break;

    case "Van":
        serviceCost = 7000;
        break;

    default:
        console.log("Invalid Vehicle Type");
}

if (vehicleType == "Car" || vehicleType == "Bike" || vehicleType == "Van") {

    if (warranty == true) {
        console.log("Eligible Repair Charges Waived");
    }
    else {
        if (engineProblem == true) {
            serviceCost = serviceCost + 3000;
        }

        if (spareParts == true) {
            serviceCost = serviceCost + 2000;
        }
    }

    console.log("Vehicle Type:", vehicleType);
    console.log("Final Service Cost: Rs.", serviceCost);
}
