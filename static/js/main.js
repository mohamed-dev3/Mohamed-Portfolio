// 1. Grab the robot elements from the HTML page using their IDs
let robotBox = document.getElementById("robot-box");
let robotHead = document.getElementById("robot-head");
let leftArm = document.getElementById("robot-left-arm");
let rightArm = document.getElementById("robot-right-arm");

// Make sure the robot exists on the current page before running animations
if (robotBox) {
    // Smooth transitions for head and arm movements
    robotBox.style.transition = "transform 0.2s ease";
    if (robotHead) robotHead.style.transition = "transform 0.15s ease-out";
    if (leftArm) leftArm.style.transition = "transform 0.15s ease-out";
    if (rightArm) rightArm.style.transition = "transform 0.15s ease-out";

    // 2. Pulse effect when clicking on the robot
    robotBox.addEventListener("click", function () {
        robotBox.style.transform = "scale(1.15)";

        setTimeout(function () {
            robotBox.style.transform = "scale(1)";
        }, 200);
    });

    // 3. Track mouse movement so the robot reaches its arm toward the cursor
    document.addEventListener("mousemove", function (event) {
        // Get the position and size of the robot on the screen
        let rect = robotBox.getBoundingClientRect();
        let robotCenterX = rect.left + rect.width / 2;
        let robotCenterY = rect.top + rect.height / 2;

        // Calculate distance between the mouse and the robot's center
        let deltaX = event.clientX - robotCenterX;
        let deltaY = event.clientY - robotCenterY;

        // Move the head slightly toward the mouse (clamped between -10px and 10px)
        let moveX = Math.max(-10, Math.min(10, deltaX / 30));
        let moveY = Math.max(-10, Math.min(10, deltaY / 30));
        if (robotHead) {
            robotHead.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }

        // Calculate the angle in degrees toward the mouse for the arm
        let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
        // Limit the arm rotation so it looks natural
        let armRotation = Math.max(-45, Math.min(45, angle / 3));

        // Reach the left arm (the one closer to the center of the screen) toward the mouse
        if (leftArm) {
            leftArm.style.transform = `rotate(${armRotation}deg)`;
        }
        if (rightArm) {
            rightArm.style.transform = `rotate(${-armRotation / 2}deg)`;
        }
    });
}


// 4. Expandable Project Cards when clicking "More Details"
let detailButtons = document.querySelectorAll(".toggle-details-btn");

detailButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Find the parent project card of the clicked button
        let card = btn.closest(".project-card");

        // Toggle the "expanded" class to smoothly open or close the card
        card.classList.toggle("expanded");

        // Change the button text based on whether the card is open or closed
        if (card.classList.contains("expanded")) {
            btn.textContent = "Show Less";
        } else {
            btn.textContent = "More Details";
        }
    });
});
