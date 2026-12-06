
# To-Do List Website

A simple and responsive To-Do List application that helps users organize and manage their daily tasks.

## Features

- Add New Tasks
- Edit Existing Tasks
- Delete Tasks
- Mark Tasks as Completed
- Filter Tasks (All, Pending, Completed)
- Task Categories
- Task Priority (High, Medium, Low)
- Due Dates
- Dashboard Statistics
- Clear Completed Tasks
- Responsive Design
- MongoDB Database Integration

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
Todolist/
│
├── Backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── Frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/sadozaisufyan27-oss/Todolist.git
```

2. Open the Backend folder:

```bash
cd Todolist/Backend
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file inside Backend:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todolist
```

5. Start the backend:

```bash
node server.js
```

6. Open `Frontend/index.html` using VS Code Live Server.

## Database

MongoDB is used to store tasks.

## Author

To-Do List Project

## License

This project is created for learning purposes.
