const express = require("express");
const path = require("path");

const app = express();
const PORT = 8080;

// Parse incoming form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve the frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Start the server
app.listen(PORT, function() {
    console.log("Server running at http://localhost:8080");
});