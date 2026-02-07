# User Management CRUD Application

This is a simple React-based CRUD (Create, Read, Update, Delete) web application for managing user information.  
The project is built with a clean and scalable structure, keeping future extensibility in mind.

---

## Features

- Add new users
- View users in a table
- Edit existing user details
- Delete users
- Form validation with clear error messages
- Clean and user-friendly UI
- Configuration-driven and extensible form design



## Tech Stack

- React (with TypeScript)
- Material UI (MUI)
- Fetch API
- JSON Server (Mock Backend)
- react-hook-form (Form handling & validation)

---

## User Fields

- First Name
- Last Name
- Email Address
- Phone Number

Validation rules:
- Names allow only letters
- Email must be a valid format
- Phone number must contain exactly 10 digits

---
Note: The backend is mocked using JSON Server and is intended for local testing only. 
In the deployed version, form submission is disabled since no live backend is connected.
## Setup Instructions

### 1. Clone the repository

git clone https://github.com/Manisha2831/react-user-crud.git
cd react-user-crud
