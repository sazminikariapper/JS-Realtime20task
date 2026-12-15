
let parkingHours = 5;
let ticketLost = false;
let parkingFull = false;

let parkingFee = 0;

if (parkingFull == true) {
    console.log("Parking Area Full");
    console.log("Entry Not Allowed");
}
else {

    if (ticketLost == true) {
        parkingFee = 1000;
    }
    else if (parkingHours <= 1) {
        parkingFee = 100;
    }
    else if (parkingHours <= 3) {
        parkingFee = 100 + ((parkingHours - 1) * 50);
    }
    else {
        parkingFee = 100 + (2 * 50) + ((parkingHours - 3) * 30);
    }

    console.log("Parking Entry Allowed");
    console.log("Total Parking Fee: Rs.", parkingFee);
}
 