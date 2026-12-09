const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { randomUUID } = require("crypto");

const {
  DynamoDBClient
} = require("@aws-sdk/client-dynamodb");

const {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  GetCommand,
  UpdateCommand,
  DeleteCommand
} = require("@aws-sdk/lib-dynamodb");

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || "*"
}));

app.use(express.json());

// Connect to DynamoDB using EC2 IAM Role
const client = new DynamoDBClient({
  region: process.env.AWS_REGION
});

const db = DynamoDBDocumentClient.from(client);

const TABLE = process.env.TABLE_NAME || "Students";

// Health check API
app.get("/", (req, res) => {
  res.json({
    message: "Student Management Backend is running!"
  });
});

// CREATE - Register a student
app.post("/students", async (req, res) => {
  try {
    const { name, email, course, college } = req.body;

    if (!name || !email || !course || !college) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const student = {
      studentId: randomUUID(),
      name,
      email,
      course,
      college
    };

    await db.send(new PutCommand({
      TableName: TABLE,
      Item: student
    }));

    res.status(201).json({
      message: "Student registered successfully",
      student
    });
  } catch (error) {
    console.error("Create error:", error);
    res.status(500).json({
      message: "Unable to register student"
    });
  }
});

// READ - Get all students
app.get("/students", async (req, res) => {
  try {
    const result = await db.send(new ScanCommand({
      TableName: TABLE
    }));

    res.json(result.Items || []);
  } catch (error) {
    console.error("Read error:", error);
    res.status(500).json({
      message: "Unable to fetch students"
    });
  }
});

// READ - Get one student
app.get("/students/:id", async (req, res) => {
  try {
    const result = await db.send(new GetCommand({
      TableName: TABLE,
      Key: {
        studentId: req.params.id
      }
    }));

    if (!result.Item) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json(result.Item);
  } catch (error) {
    console.error("Get error:", error);
    res.status(500).json({
      message: "Unable to fetch student"
    });
  }
});

// UPDATE - Update student details
app.put("/students/:id", async (req, res) => {
  try {
    const { name, email, course, college } = req.body;

    if (!name || !email || !course || !college) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const result = await db.send(new UpdateCommand({
      TableName: TABLE,
      Key: {
        studentId: req.params.id
      },
      UpdateExpression:
        "SET #n = :n, email = :e, course = :c, college = :cl",
      ExpressionAttributeNames: {
        "#n": "name"
      },
      ExpressionAttributeValues: {
        ":n": name,
        ":e": email,
        ":c": course,
        ":cl": college
      },
      ConditionExpression: "attribute_exists(studentId)",
      ReturnValues: "ALL_NEW"
    }));

    res.json({
      message: "Student updated successfully",
      student: result.Attributes
    });
  } catch (error) {
    console.error("Update error:", error);

    if (error.name === "ConditionalCheckFailedException") {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(500).json({
      message: "Unable to update student"
    });
  }
});

// DELETE - Delete student
app.delete("/students/:id", async (req, res) => {
  try {
    await db.send(new DeleteCommand({
      TableName: TABLE,
      Key: {
        studentId: req.params.id
      },
      ConditionExpression: "attribute_exists(studentId)"
    }));

    res.json({
      message: "Student deleted successfully"
    });
  } catch (error) {
    console.error("Delete error:", error);

    if (error.name === "ConditionalCheckFailedException") {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(500).json({
      message: "Unable to delete student"
    });
  }
});

// Start backend server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});