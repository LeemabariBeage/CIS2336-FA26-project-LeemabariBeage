const express = require("express");
const path = require("path");
const router = express.Router();

const bookingController = require("../controllers/bookingController");
const checkAvailability = require("../middleware/checkAvailability");

// Check room availability
router.get("/availability", bookingController.getAvailability);

// Process a room reservation
router.post("/booking", checkAvailability, bookingController.createBooking);

// Display the confirmation page
router.get("/confirmation", function(req, res) {
    res.sendFile(path.join(__dirname, "../views/confirmation.html"));
});

// Display the decline page
router.get("/decline", function(req, res) {
    res.sendFile(path.join(__dirname, "../views/decline.html"));
});

module.exports = router;