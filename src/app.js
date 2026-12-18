require("dotenv").config();

const express = require("express");
const connectDB = require("./config/database");
const User = require("./models/user");

const app = express();

app.use(express.json());

app.post("/signup", async (req, res) => {
    try {
        const user = new User(req.body);

        await user.save();

        res.status(201).send("User Added Successfully....");
    } catch (err) {
        res.status(400).send("Error saving the user: " + err.message);
    }
});

const PORT = 3000;

connectDB()
    .then(() => {
        console.log("Database connection is established!");
        app.listen(PORT, () => {
            console.log(`Your server is running at port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Database connection cannot be established:", err.message);
    });
