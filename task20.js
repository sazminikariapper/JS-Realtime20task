
let accountVerified = true;
let skillsMatch = true;
let rating = 4.5;
let activeProjects = 2;

let projectBudget = 50000;
let minimumBudget = 30000;

let escrowDeposited = true;

if (accountVerified == true) {

    if (skillsMatch == true) {

        if (rating >= 4.0) {

            if (activeProjects < 3) {

                if (projectBudget >= minimumBudget) {

                    if (escrowDeposited == true) {

                        console.log("Project Assignment Approved");

                    }
                    else {
                        console.log("Rejected: Client Payment Not Deposited");
                    }

                }
                else {
                    console.log("Rejected: Project Budget Too Low");
                }

            }
            else {
                console.log("Rejected: Maximum Active Projects Reached");
            }

        }
        else {
            console.log("Rejected: Rating Below 4.0");
        }

    }
    else {
        console.log("Rejected: Skills Not Matching");
    }

}
else {
    console.log("Rejected: Account Not Verified");
}
