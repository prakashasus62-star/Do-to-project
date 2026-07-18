const express = require("express");

const cors = require("cors");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use(taskRoutes);

app.get("/", (req, res) => {

    res.send("Backend Running");

});

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server Running on Port ${PORT}`);

});