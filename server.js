const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/tasks");

const app = express();


app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/tasksdb")
  .then(() => console.log("MongoDB подключена"))
  .catch(err => console.log("Ошибка базы:", err));


app.use("/", taskRoutes);


app.listen(3000, () => console.log("Сервер работает на порту 3000"));