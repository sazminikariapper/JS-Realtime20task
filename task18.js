
let walletActive = true;
let enteredPIN = 1234;
let correctPIN = 1234;
let wrongAttempts = 0;

let transactionAmount = 60000;
let balance = 100000;
let dailyLimit = 100000;
let todayTransaction = 20000;

let enteredOTP = 5678;
let correctOTP = 5678;

if (walletActive == true) {

    if (enteredPIN == correctPIN) {

        if (transactionAmount > 50000) {

            if (enteredOTP == correctOTP) {

                if (balance >= transactionAmount) {

                    if ((todayTransaction + transactionAmount) <= dailyLimit) {
                        console.log("Transaction Successful");
                    }
                    else {
                        console.log("Daily Transaction Limit Exceeded");
                    }

                }
                else {
                    console.log("Insufficient Wallet Balance");
                }

            }
            else {
                console.log("Incorrect OTP");
            }

        }
        else {

            if (balance >= transactionAmount) {

                if ((todayTransaction + transactionAmount) <= dailyLimit) {
                    console.log("Transaction Successful");
                }
                else {
                    console.log("Daily Transaction Limit Exceeded");
                }

            }
            else {
                console.log("Insufficient Wallet Balance");
            }

        }

    }
    else {

        wrongAttempts = wrongAttempts + 1;

        if (wrongAttempts >= 3) {
            console.log("Wallet Temporarily Blocked");
        }
        else {
            console.log("Incorrect PIN");
        }

    }

}
else {
    console.log("Wallet Is Not Active");
}
