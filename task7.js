
let membership = "Premium";
let membershipActive = true;
let borrowedBooks = 3;
let overdueBooks = false;
let bookAvailable = true;

let bookLimit = 0;

switch (membership) {
    case "Basic":
        bookLimit = 2;
        break;

    case "Premium":
        bookLimit = 5;
        break;

    case "Gold":
        bookLimit = 10;
        break;

    default:
        console.log("Invalid Membership");
}

if (membership == "Basic" || membership == "Premium" || membership == "Gold") {

    if (membershipActive == true) {

        if (borrowedBooks < bookLimit) {

            if (overdueBooks == false) {

                if (bookAvailable == true) {
                    console.log("Book Issued Successfully");
                }
                else {
                    console.log("Book Not Available");
                }

            }
            else {
                console.log("Please Return Overdue Books");
            }

        }
        else {
            console.log("Borrowing Limit Reached");
        }

    }
    else {
        console.log("Membership Is Not Active");
    }

}
