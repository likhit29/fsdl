const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // IMPORTANT for form

mongoose.connect("mongodb://127.0.0.1:27017/studentDB");

const Student = mongoose.model("Student", {
    name: String,
    roll: String,
    branch: String
});

app.post("/add", async (req, res) => {
    let s = new Student(req.body);
    await s.save();
    res.send("Saved");
});

app.get("/all", async (req, res) => {
    let data = await Student.find();
    res.json(data);
});

app.listen(3000, () => console.log("Server running"));