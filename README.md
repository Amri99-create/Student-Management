
# AWS 3-Tier Student Management System

## Project Overview
The AWS 3-Tier Student Management System is a cloud-based application designed to manage student information using AWS services.

The application uses a frontend, backend, and database architecture to perform student registration and management operations.

## Architecture

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** Amazon DynamoDB
- **Cloud Platform:** AWS
- **Compute Service:** Amazon EC2
- **Storage and Hosting:** Amazon S3
- **Security:** AWS IAM Roles and Policies

## Features

- Register new students
- View all student records
- View individual student details
- Update student information
- Delete student records
- REST API integration
- DynamoDB database connectivity
- Secure AWS access using IAM roles

## Project Structure

```text
aws-3tier-student-management/
│
├── backend/
│   ├── server.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
```

## AWS Services Used

1. Amazon EC2 – Hosts the Node.js backend.
2. Amazon DynamoDB – Stores student information.
3. Amazon S3 – Hosts the frontend website.
4. AWS IAM – Manages secure permissions.
5. Amazon VPC – Provides network infrastructure.

## Backend Installation

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install express cors dotenv @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb
```

## Environment Configuration

Create a `.env` file:

```env
AWS_REGION=ap-south-1
TABLE_NAME=Students
PORT=3000
FRONTEND_ORIGIN=*
```

## Run the Application

Start the backend server:

```bash
node server.js
```

The backend runs on:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /students | Register student |
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

## Security

- AWS IAM roles are used for backend access to DynamoDB.
- Environment variables are stored in `.env`.
- `.env` and `node_modules` are excluded using `.gitignore`.
- EC2 security group rules should restrict unnecessary access.

## Project Objective

To develop and deploy a cloud-based student management application using AWS services and a 3-tier architecture.

## Author

Amrita Swain

MCA Graduate | AWS Cloud Computing
