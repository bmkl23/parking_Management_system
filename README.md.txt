Vehicle Parking System (P01)

A full-stack Vehicle Parking Management System built with React frontend and Node.js backend using MongoDB.The system allows guests to register vehicles, allocate parking slots, and admins to manage real-time parking availability and logs.

-----------------------------------------------------------------

Tech Stack

Frontend: React.js, Tailwind CSS, Material UI
Backend: Node.js, Express.js, MongoDB, Mongoose

Tools: Figma (UI design), GitHub

-------------------------------------------------------------------
Key Features

Parking slot allocation
Guest registration & vehicle registration
Real-time slot availability
Entry and exit logging
Admin dashboard for monitoring allocations

System Flow

User

Guest visits the Home Page.
Clicks the Allocate a Slot button.
Login popup appears.
If not registered, user clicks the SignUp link.
Fills the registration form and submits.
Redirected to the Login popup, logs in using email & password.
Navigates to the Slot Allocation Page.
If the user has no registered vehicles, he registers vehicles first.

After vehicle registration, selects a vehicle and clicks Allocate Slot.
System checks for available slots:
If slots are available, allocation succeeds.
If all slots are occupied, system shows “All Slots are allocated”.

------------------------------------------------------

Admin / GateKeeper 

Admin logs in using predefined email & password.
At the hotel gate, Admin monitors parking allocations:
Tracks User’s allocation by ID.
Updates Arrival Time and sets Slot Status = Occupied.

When Guest leaves:

Admin updates Exit Time and sets Slot Status = Available.
Admin can view the Log History Table, but cannot modify user 
allocations.


--------------------------------------------------------------------

Folder Structure

vehicle_parking_system
 backend  :  Node.js + Express + MongoDB
 rontend   :  React + Tailwind + Material UI

---------------------------------------------------------------------

How to Run

Backend
cd backend
node server.js   or nodemon server.js

Frontend
cd frontend
npm run dev