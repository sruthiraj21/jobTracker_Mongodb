# JobTrackr API – MongoDB & Mongoose

## Project Overview

JobTrackr is a REST API built using Node.js, Express.js, MongoDB, and Mongoose.

This project is an extension of the Day 05 JobTrackr API. In Day 06, the in-memory array storage is replaced with MongoDB Atlas.

The API allows users to manage job applications, store application notes, track application statuses, and view application statistics.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript (ES Modules)
- dotenv
- Postman

## Project Structure

```text
job_tracker/
│
├── scripts/
│   └── seed.js
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── applicationControllers.js
│   │
│   ├── Error/
│   │   └── ApiError.js
│   │
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   └── requestLogger.js
│   │
│   ├── models/
│   │   ├── application.js
│   │   └── user.js
│   │
│   ├── routes/
│   │   └── applicationRoutes.js
│   │
│   ├── app.js
│   └── server.js
│
├── postman/
│   └── JobTrackr.postman_collection.json
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```







