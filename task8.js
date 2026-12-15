
let vehicleAge = 6;
let previousAccident = true;
let noClaimBonus = false;
let documentsValid = true;

let premium = 0;

if (documentsValid == false) {
    console.log("Insurance Renewal Rejected: Expired Documents");
}
else {

    if (vehicleAge < 5) {
        premium = 10000;
    }
    else if (vehicleAge <= 10) {
        premium = 15000;
    }
    else {
        premium = 20000;
    }

    if (previousAccident == true) {
        premium = premium + (premium * 15 / 100);
    }

    if (noClaimBonus == true) {
        premium = premium - (premium * 10 / 100);
    }

    console.log("Insurance Renewal Successful");
    console.log("Final Premium: Rs.", premium);
}
