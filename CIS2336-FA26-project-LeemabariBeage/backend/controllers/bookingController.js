// Store bookings in memory
const bookings = {};

// Check if a room is available
function isAvailable(room, date, startTime, endTime) {
    const key = room + "_" + date;

    if (!bookings[key]) {
        return true;
    }

    for (const booking of bookings[key]) {
        if (startTime < booking.endTime && endTime > booking.startTime) {
            return false;
        }
    }

    return true;
}

// Return room availability
function getAvailability(req, res) {
    const { room, date, startTime, endTime } = req.query;
    const rooms = ["Room 1", "Room 2", "Room 3", "Room 4", "Room 5"];

    if (!rooms.includes(room) || !date || !startTime || !endTime) {
        return res.status(400).json({ available: false });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(endTime)) {
        return res.status(400).json({ available: false });
    }

    const reservationStart = new Date(date + "T" + startTime);
const reservationDate = new Date(date + "T00:00:00Z");

if (isNaN(reservationStart.getTime()) ||
    isNaN(reservationDate.getTime()) ||
    reservationDate.toISOString().slice(0, 10) !== date ||
    reservationStart <= new Date() ||
    endTime <= startTime) {
    return res.status(400).json({ available: false });
}

    res.json({
        available: isAvailable(room, date, startTime, endTime)
    });
}

// Save a room booking
function createBooking(req, res) {
    const { name, email, room, date, startTime, endTime } = req.body;
    const key = room + "_" + date;

    if (!bookings[key]) {
        bookings[key] = [];
    }

    bookings[key].push({
        name,
        email,
        startTime,
        endTime
    });

    res.redirect("/confirmation");
}

module.exports = {
    isAvailable,
    getAvailability,
    createBooking
};