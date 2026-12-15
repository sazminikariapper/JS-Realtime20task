
let signalColour = "Green";
let emergencyVehicle = true;
let pedestrianCrossing = false;
let policeOverride = false;
let officerInstruction = "Stop";

let vehicleAction = "";

// 1. Check traffic police override
if (policeOverride == true) {

    vehicleAction = officerInstruction;

} 
else {

    // 2. Check emergency vehicle
    if (emergencyVehicle == true) {

        vehicleAction = "Give Priority to Emergency Vehicle";

    } 
    else {

        // 3. Check pedestrian crossing
        if (pedestrianCrossing == true) {

            vehicleAction = "Stop for Pedestrian Crossing";

        } 
        else {

            // 4. Check traffic signal colour
            switch (signalColour) {

                case "Red":
                    vehicleAction = "Stop";
                    break;

                case "Yellow":
                    vehicleAction = "Prepare to Stop";
                    break;

                case "Green":
                    vehicleAction = "Move";
                    break;

                default:
                    vehicleAction = "Invalid Signal Colour";
            }
        }
    }
}

// 5. Display vehicle action
console.log("Signal Colour:", signalColour);
console.log("Vehicle Action:", vehicleAction);
