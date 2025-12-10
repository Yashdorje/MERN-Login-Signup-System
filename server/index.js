const express = require("express");
const cors = require("cors");
const Employeemodel = require("./models/Employee");
const connectDB = require("./db");

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "All fields are required"
      });
    }

    const user = await Employeemodel.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "You have to signup first"
      });
    }

    if (user.password !== password) {
      return res.json({
        success: false,
        message: "The password is incorrect"
      });
    }

    return res.json({
      success: true,
      message: "Login successful"
    });

  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
});


app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await Employeemodel.findOne({ email });

    if (existingUser) {
      return res.json({
        success: false,
        message: "User already exists, please login"
      });
    }

    const employee = await Employeemodel.create({ name, email, password });

    return res.json({
      success: true,
      user: employee,
      message: "Registered successfully"
    });

  } catch (err) {
    console.error("Register Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
});

app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
