const express = require("express");

const app = express();

// Import routes
const testRoutes = require("./routes/testRoutes");

// Use routes
app.use("/api", testRoutes);

app.get("/", (req, res) => {
    res.send("Server is running 🚀");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
