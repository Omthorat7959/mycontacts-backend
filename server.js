const express = require("express");
const connectDb = require("./config/db");
const errorHandler = require("./middleware/errorHandler");
require("dotenv").config();


console.log("Connecting to MongoDB...");
connectDb();


const app = express();
const port = process.env.PORT || 5000;

// Middleware to read JSON body
app.use(express.json());



// Routes x
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});


