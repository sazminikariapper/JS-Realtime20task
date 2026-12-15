
let people = 4;
let tableAvailable = true;
let workingHours = true;

let tableType = "";

if (workingHours == true) {

    if (tableAvailable == true) {

        if (people >= 1 && people <= 2) {
            tableType = "Small Table";
        }
        else if (people <= 5 && people >= 3) {
            tableType = "Medium Table";
        }
        else if (people <= 10 && people >= 6) {
            tableType = "Large Table";
        }
        else if (people > 10) {
            tableType = "Group Reservation";
        }
        else {
            tableType = "Invalid Number of People";
        }

        if (people >= 1) {
            console.log("Reservation Successful");
            console.log("Table Type:", tableType);
        }
        else {
            console.log("Invalid Number of People");
        }

    }
    else {
        console.log("Selected Table Not Available");
    }

}
else {
    console.log("Outside Restaurant Working Hours");
}
