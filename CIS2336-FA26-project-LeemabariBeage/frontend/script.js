const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("show");

    if (navigation.classList.contains("show")) {
        menuButton.setAttribute("aria-expanded", "true");
    } else {
        menuButton.setAttribute("aria-expanded", "false");
    }
});

const bookingForm = document.getElementById("bookingForm");
const availabilityButton = document.getElementById("checkAvailability");
const bookingMessage = document.getElementById("bookingMessage");

if (bookingForm && availabilityButton && bookingMessage) {
    availabilityButton.addEventListener("click", async function() {
        const room = bookingForm.elements["room"].value;
        const date = bookingForm.elements["date"].value;
        const startTime = bookingForm.elements["startTime"].value;
        const endTime = bookingForm.elements["endTime"].value;

        if (!room || !date || !startTime || !endTime) {
            bookingMessage.textContent = "Please select a room, date, and time.";
            return;
        }

        if (endTime <= startTime) {
            bookingMessage.textContent = "The end time must be after the start time.";
            return;
        }

        if (new Date(date + "T" + startTime) <= new Date()) {
            bookingMessage.textContent = "Please select a future date and time.";
            return;
        }

        const params = new URLSearchParams({
            room,
            date,
            startTime,
            endTime
        });

        try {
            const response = await fetch("/availability?" + params.toString());

            if (!response.ok) {
                bookingMessage.textContent = "Unable to check availability. Please review your reservation details.";
                return;
        }

            const data = await response.json();

            if (data.available) {
                bookingMessage.textContent = "The selected room is available!";
            } else {
                bookingMessage.textContent = "The selected room is unavailable during this time.";
            }
        } catch (error) {
            bookingMessage.textContent = "Unable to check availability. Please try again.";
        }
    });

    bookingForm.addEventListener("change", function() {
        bookingMessage.textContent = "";
    });
}