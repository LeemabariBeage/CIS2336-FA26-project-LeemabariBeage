const { isAvailable } = require("../controllers/bookingController");

function checkAvailability(req, res, next) {
    const { name, email, room, date, startTime, endTime } = req.body || {};

    const rooms = ["Room 1", "Room 2", "Room 3", "Room 4", "Room 5"];

    // Check that all required fields are provided
    if (typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof room !== "string" || !room ||
        typeof date !== "string" || !date ||
        typeof startTime !== "string" || !startTime ||
        typeof endTime !== "string" || !endTime) {
        return res.redirect("/decline?reason=missing");
    }

    // Check that the selected room is valid
    if (!rooms.includes(room)) {
        return res.redirect("/decline?reason=room");
    }

    // Check that the email is valid
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.redirect("/decline?reason=email");
    }

    // Check the date and time formats
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(endTime)) {
        return res.redirect("/decline?reason=time");
    }

    // Check that the reservation date is valid and in the future
    const reservationStart = new Date(date + "T" + startTime);
    const reservationDate = new Date(date + "T00:00:00Z");

    if (isNaN(reservationStart.getTime()) ||
        isNaN(reservationDate.getTime()) ||
        reservationDate.toISOString().slice(0, 10) !== date ||
        reservationStart <= new Date()) {
        return res.redirect("/decline?reason=date");
    }

    // Check that the end time is after the start time
    if (endTime <= startTime) {
        return res.redirect("/decline?reason=time");
    }

    // Check for conflicting reservations
    if (!isAvailable(room, date, startTime, endTime)) {
        return res.redirect("/decline?reason=unavailable");
    }

    next();
}

module.exports = checkAvailability;