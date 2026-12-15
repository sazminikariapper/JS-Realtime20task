
let faultType = "Transformer";
let affectedCustomers = 100;
let hospitalAffected = true;
let backupPower = true;
let technicianAvailable = true;

let priority = "";

if (hospitalAffected == true) {
    priority = "Highest Priority";
}
else if (affectedCustomers >= 50) {
    priority = "High Priority";
}
else {
    priority = "Normal Priority";
}

console.log("Priority:", priority);

if (backupPower == true) {
    console.log("Provide Temporary Power Supply");
}

if (technicianAvailable == false) {
    console.log("Create Maintenance Request");
}
else {

    switch (faultType) {

        case "Transformer":
            console.log("Send Specialist Technician");
            break;

        case "Cable":
            console.log("Send Cable Repair Team");
            break;

        case "Meter":
            console.log("Send Meter Technician");
            break;

        default:
            console.log("Invalid Fault Type");
    }
}
