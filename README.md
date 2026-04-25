
# LAB 5: MongoDB & Database Mastery

## Overview
This lab focuses on storing and retrieving data persistently using MongoDB and Mongoose within a Node.js/Express environment. It builds on previous labs covering async/await patterns, modular code, REST APIs, and HTTP design, highlighting the need for scalable, production-ready data storage.


## What You'll Build
- MongoDB connection setup using Mongoose
- Mongoose schemas for `Event` and `User` with validation
- Models incorporating relationships and methods
- Complete CRUD operations with advanced queries (filtering, sorting, pagination)
- Indexes for optimized performance
- Integration of database operations into controllers and server

## Prerequisites
- Completion of LAB 1-4 (async/await, REST APIs)
- Node.js and npm installed
- MongoDB Atlas account set up
- VS Code editor


## Setup Instructions

1. **Clone and Setup Lab**
```bash
cd ~/nodeJsLabs
cp -r lab4 lab5
cd lab-5

1. Install Mongoose

npm install mongoose

1. Create Database Connection

- File: src/config/database.js

- Connects to MongoDB using Mongoose with error handling and connection logging.

1. Test Connection

- File: test-db-connection.js

- Run:

node test-db-connection.js

- Confirm successful MongoDB connection.

Key Components

Schemas & Models

- EventSchema.js: Defines event attributes such as title, date, location, capacity, attendees, with validation rules.

- UserSchema.js: Defines user attributes including name, email, role, events attended and organized.

- Models exported from src/models/index.js.

Services

- eventService.js: Contains functions for creating events, querying with filters and pagination, and other DB operations.

- userService.js: Supports creating users, fetching by ID or email, and managing event relationships.

Controllers & Routes

- eventController.js: Uses services to implement REST API endpoints for events.

- server.js: Ensures database connection established before server startup.

Advanced Features

- Complex queries with filters, regex search, pagination.

- Aggregation pipelines for statistics.

- Indexes on frequently queried fields for performance optimization.

- Bonus: full-text search, geospatial queries, backups, transactions, and data export.

Troubleshooting

- Check MongoDB service running and connection strings if connection fails.

- Review schema validations on data errors.

- Inspect databases and documents using tools like MongoDB Compass.

- Validate ObjectId formats and existence for 404 errors.

Deliverables

Submit the following files:

- src/config/database.js

- src/models/EventSchema.js

- src/models/UserSchema.js

- src/models/index.js

- src/services/eventService.js

- src/services/userService.js

- src/controllers/eventController.js

- server.js

- test-database-queries.js

Learning Outcomes

By completing this lab, you will be able to:

- Connect Node.js apps to MongoDB using Mongoose

- Define and validate data schemas

- Perform CRUD operations with robust error handling

- Query data efficiently using filters, sorting, and pagination

- Optimize with indexes and aggregations

- Build scalable, persistent data-driven applications