
let flightType = "International";
let ticketValid = true;
let passportVerified = true;
let baggageWeight = 35;
let prohibitedItems = false;
let beforeDeadline = true;

let weightLimit = 0;
let extraCharge = 0;

if (ticketValid == true) {

    if (passportVerified == true) {

        if (prohibitedItems == false) {

            if (beforeDeadline == true) {

                switch (flightType) {

                    case "Domestic":
                        weightLimit = 20;
                        break;

                    case "International":
                        weightLimit = 30;
                        break;

                    default:
                        console.log("Invalid Flight Type");
                }

                if (flightType == "Domestic" || flightType == "International") {

                    if (baggageWeight > weightLimit) {
                        extraCharge = (baggageWeight - weightLimit) * 1000;
                    }

                    console.log("Baggage Check-in Successful");
                    console.log("Extra Charge: Rs.", extraCharge);
                }

            }
            else {
                console.log("Check-in Deadline Passed");
            }

        }
        else {
            console.log("Baggage Rejected: Prohibited Items");
        }

    }
    else {
        console.log("Passport Verification Failed");
    }

}
else {
    console.log("Invalid Flight Ticket");
}
