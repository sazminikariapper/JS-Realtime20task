
let age = 10;
let ticketPrice = 1000;
let seatsAvailable = true;
let validDate = true;

let finalPrice = 0;

if (validDate == true) {

    if (seatsAvailable == true) {

        if (age < 5) {
            finalPrice = 0;
        }
        else if (age <= 12) {
            finalPrice = ticketPrice / 2;
        }
        else {
            finalPrice = ticketPrice;
        }

        console.log("Booking Successful");
        console.log("Ticket Price: Rs.", finalPrice);

    }
    else {
        console.log("Booking Failed: No Seats Available");
    }

}
else {
    console.log("Invalid Travel Date");
}
