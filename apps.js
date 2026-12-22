
let accountBalance = 10000;
let withdrawal = 3500;

// Check Balance
if (accountBalance >= withdrawal) {
    let remainingBalance = accountBalance - withdrawal;
        console.log("Withdrawal Successful!");
    console.log("Withdrawal Amount: Rs.", withdrawal);
    console.log("Remaining Balance: Rs.", Math.abs(remainingBalance));
}
 else {
    console.log("Insufficient Balance!");

    let shortAmount = withdrawal - accountBalance;

    console.log("Short Amount: Rs.", Math.abs(shortAmount));
}
