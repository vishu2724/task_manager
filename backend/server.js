const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());


let tasks = [];
let idCounter = 1;


app.get("/tasks", (req, res) => {
  res.json(tasks);
});


app.post("/tasks", (req, res) => {
  const { text } = req.body;

  const newTask = {
    id: idCounter++,
    text: text
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});


app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.filter(task => task.id !== id);

  res.json({ message: "Task deleted" });
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});