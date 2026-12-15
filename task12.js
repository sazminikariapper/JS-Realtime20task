
let category = "Gold";
let ticketCount = 3;
let age = 20;
let ticketsAvailable = true;

let ticketPrice = 0;
let total = 0;

switch (category) {
    case "Silver":
        ticketPrice = 2000;
        break;

    case "Gold":
        ticketPrice = 5000;
        break;

    case "Platinum":
        ticketPrice = 10000;
        break;

    case "VIP":
        ticketPrice = 15000;
        break;

    default:
        console.log("Invalid Ticket Category");
}

if (category == "Silver" || category == "Gold" || category == "Platinum" || category == "VIP") {

    if (ticketsAvailable == true) {

        if (ticketCount >= 1 && ticketCount <= 5) {

            if (category == "VIP" && age < 18) {
                console.log("VIP Ticket Requires Age 18+");
            }
            else {

                total = ticketPrice * ticketCount;

                if (ticketCount >= 3) {
                    total = total - (total * 5 / 100);
                }

                console.log("Ticket Purchase Successful");
                console.log("Final Amount: Rs.", total);
            }

        }
        else {
            console.log("Maximum 5 Tickets Allowed");
        }

    }
    else {
        console.log("Tickets Not Available");
    }
}
