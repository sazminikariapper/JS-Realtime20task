
let inStock = true;
let qualityPassed = true;
let packagingCompleted = true;
let addressVerified = true;
let fragile = true;
let specialPackaging = true;

if (inStock == true) {

    if (qualityPassed == true) {

        if (packagingCompleted == true) {

            if (addressVerified == true) {

                if (fragile == true) {

                    if (specialPackaging == true) {
                        console.log("Dispatch Confirmed");
                    }
                    else {
                        console.log("Special Packaging Required");
                    }

                }
                else {
                    console.log("Dispatch Confirmed");
                }

            }
            else {
                console.log("Delivery Address Not Verified");
            }

        }
        else {
            console.log("Packaging Not Completed");
        }

    }
    else {
        console.log("Quality Inspection Failed");
    }

}
else {
    console.log("Product Out Of Stock");
}
