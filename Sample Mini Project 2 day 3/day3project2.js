let age = prompt("Enter your age:");
if (age >= 25) {
    console.log("You are eligible to vote.");
    console.log("You can drink alcohol.");
    console.log("You can rent a car.");
} else if (age >= 21) {
    console.log("You are eligible to vote.");
    console.log("You can drink alcohol.");
} else if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote, drink alcohol, or rent a car.");
}

