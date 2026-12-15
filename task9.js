
let plan = "Monthly";
let personalTrainer = true;
let locker = true;
let paymentSuccessful = true;
let activeMembership = false;

let amount = 0;

switch (plan) {
    case "Monthly":
        amount = 3000;
        break;

    case "Quarterly":
        amount = 8000;
        break;

    case "Annual":
        amount = 25000;
        break;

    default:
        console.log("Invalid Membership Plan");
}

if (plan == "Monthly" || plan == "Quarterly" || plan == "Annual") {

    if (paymentSuccessful == true) {

        if (personalTrainer == true) {
            amount = amount + 5000;
        }

        if (locker == true) {
            amount = amount + 1000;
        }

        if (activeMembership == true) {
            console.log("Membership Renewal");
        }
        else {
            console.log("New Membership");
        }

        console.log("Payment Successful");
        console.log("Final Amount: Rs.", amount);

    }
    else {
        console.log("Payment Failed");
    }
}
