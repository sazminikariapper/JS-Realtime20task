
let materialType = "Cement";
let quantity = 100;
let availableQuantity = 150;

let supplierVerified = true;
let qualityApproved = true;
let vehicleAvailable = true;
let urgentDelivery = true;
let managerApproval = true;

let pricePerUnit = 0;
let totalCost = 0;

switch (materialType) {

    case "Cement":
        pricePerUnit = 1500;
        break;

    case "Steel":
        pricePerUnit = 5000;
        break;

    case "Sand":
        pricePerUnit = 1000;
        break;

    case "Bricks":
        pricePerUnit = 50;
        break;

    default:
        console.log("Invalid Material Type");
}

if (materialType == "Cement" || materialType == "Steel" || materialType == "Sand" || materialType == "Bricks") {

    if (availableQuantity >= quantity) {

        if (supplierVerified == true) {

            if (qualityApproved == true) {

                if (vehicleAvailable == true) {

                    if (managerApproval == true) {

                        totalCost = quantity * pricePerUnit;

                        if (urgentDelivery == true) {
                            totalCost = totalCost + (totalCost * 15 / 100);
                        }

                        console.log("Material Order Approved");
                        console.log("Total Cost: Rs.", totalCost);

                    }
                    else {
                        console.log("Manager Approval Required");
                    }

                }
                else {
                    console.log("Delivery Vehicle Not Available");
                }

            }
            else {
                console.log("Quality Certificate Not Approved");
            }

        }
        else {
            console.log("Supplier Not Verified");
        }

    }
    else {
        console.log("Insufficient Material Quantity");
    }

}
