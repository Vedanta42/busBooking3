const express = require("express");
const {sequelize} = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Bus Booking System");
});

app.use("/users", userRoutes);
app.use("/buses", busRoutes);

// Start the server after ensuring the database is connected
sequelize.authenticate()
    .then(()=>{
        console.log("Connection has been established");
        app.listen(3000, ()=>{
            console.log('Server is running on port 3000');
        });
    })
    .catch((err) => {
        console.log('Error connecting to MySQL:',err);
    });