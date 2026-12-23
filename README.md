# Expense Tracker

A full-stack web app for recording and viewing personal expenses. Expenses are saved in an online database, so they are still there after you refresh the page or switch to another device.

**Live app:** [YOUR_FRONTEND_RENDER_LINK](https://expense-tracker-fxwq.onrender.com/)

![Screenshot of the Expense Tracker](./screenshot.png)

## Features

- Add an expense
- View all saved expenses
- Data stored in MongoDB Atlas instead of the browser

## Built with

| Part | Tools |
|---|---|
| Frontend | React, Vite, Tailwind CSS v4 |
| Backend | Node.js, Express |
| Database | MongoDB Atlas |
| Hosting | Render |

## How it works

1. The React frontend sends a request to the Express backend.
2. The backend reads from or writes to MongoDB Atlas.
3. The backend sends the result back, and the page updates.

## Run it on your computer

### What you need

- [Node.js](https://nodejs.org) (LTS version)
- [Git](https://git-scm.com)
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) database


## Environment variables

| Name | What it is |
|---|---|
| `MONGODB_URI` | The connection string for your MongoDB Atlas database |
| `PORT` | The port the backend runs on |

Never commit the `.env` file. It contains your database password.

## Next steps

- Improve the layout on mobile phones

## Author

**John Kwesi Boateng**
