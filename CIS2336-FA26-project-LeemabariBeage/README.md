# UH Sugar Land Student Center

## Project Overview

This project is a website for a proposed student center at the University of Houston Sugar Land campus. The website provides information about the student center, study spaces, events, and building layout. It also allows students to check room availability and make study room reservations.

## Developer

- Name: Leemabari Beage
- Email: lgbeage@cougarnet.uh.edu
- Course: CIS 2336
- Semester: Fall 2026

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- Git and GitHub

## Website Features

- Dynamic navigation menu
- Student center information
- Five reservable study rooms: Autumn, Bliss, Cinnamon, Divine, and Enchant
- Room availability checker
- Study room reservation form
- Reservation confirmation and decline pages
- Upcoming events page
- Conceptual building map
- Five collapsible frequently asked questions
- References and AI assistance documentation

## Installation and Setup

1. Clone or download this GitHub repository.
2. Open the project folder containing package.json in Visual Studio Code.
3. Make sure Node.js and npm are installed.
4. Open the terminal and install the required dependencies:

   ```
   npm install
   ```

5. Start the server:

   ```
   npm start
   ```

   Windows PowerShell users can use npm.cmd install and npm.cmd start if npm commands are restricted.

6. Open the following address in a web browser:

   http://localhost:8080

7. To stop the server, press Ctrl+C in the terminal.

## Project Structure

### Frontend

- index.html - Homepage
- about.html - Student center information
- spaces.html - Study room information
- booking.html - Study room reservation form
- events.html - Upcoming events
- map.html - Conceptual building layout
- faq.html - Frequently asked questions
- references.html - Resources and AI assistance
- style.css - Website styling
- script.js - Navigation and booking interactions

### Backend

- app.js - Configures and starts the Express server
- controllers/bookingController.js - Handles reservations and availability
- middleware/checkAvailability.js - Validates reservation requests and checks for conflicts
- routes/bookingRoutes.js - Defines booking-related routes
- views/confirmation.html - Successful reservation page
- views/decline.html - Unsuccessful reservation page

## Backend Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | /availability | Checks room availability |
| POST | /booking | Validates and processes a reservation |
| GET | /confirmation | Displays the reservation confirmation page |
| GET | /decline | Displays the reservation decline page |

## How to Reserve a Study Room

1. Navigate to the Booking page.
2. Enter your name and email address.
3. Select one of the five study rooms.
4. Select a reservation date, start time, and end time.
5. Click Check Availability to check for existing reservations.
6. Submit the reservation form.
7. The website displays a confirmation or decline page based on the reservation request.

## Data Storage and Validation

Reservations are stored in an in-memory JavaScript object. No external database is required.

The backend validates required fields, email addresses, room selections, reservation dates, and reservation times. It also prevents overlapping reservations for the same room on the same date.

Because reservations are stored in memory, they are cleared whenever the server is restarted.

## Testing

The following features were manually tested:

- Navigation menu and website links
- Collapsible FAQ sections
- Embedded image display
- Valid room reservations
- Conflicting room reservations
- Consecutive reservations without overlapping times
- Reservations for different rooms
- Invalid reservation times
- Past reservation dates
- Blank or whitespace-only names
- Reservation confirmation and decline pages
- Updated study room names

All listed tests passed during local testing.

## References and AI Assistance

Development resources, image credits, and AI assistance are documented on the References page.

## Disclaimer

This website was created for an academic project. The proposed student center, room reservations, events, and building layout are for demonstration purposes and do not represent an official University of Houston reservation system.