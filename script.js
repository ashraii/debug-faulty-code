let userName = "Student";
let clickCount = 0;

const message = document.getElementById("message");

console.log("Script loaded successfully");
console.log("Initial user:", userName);

function changeMessage() {
    try {
        clickCount++;
        console.log("Button clicked:", clickCount);

        if (clickCount === 1) {
            message.textContent = "Hello " + userName + "!";
        } else if (clickCount > 1) {
            message.textContent = "Clicked " + clickCount + " times";
        }
    } catch (error) {
        console.error("Error occurred:", error.message);
    }
}

function debugExample() {
    let num = 10;

    let result = num + 5;
    console.log("Debug result:", result);
}

debugExample();

console.log("All functions loaded correctly");