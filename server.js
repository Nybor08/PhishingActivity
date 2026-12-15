const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;


// Middleware to parse JSON bodies and serve static files
app.use(express.json());
app.use(express.static(path.join(__dirname)));


// Endpoint to receive the typed credentials
app.post("/api/login", (req, res) => {
  const { email, password, remember } = req.body;


  console.log("--- Login Attempt Received ---");
  console.log(`Email:    ${email}`);
  console.log(`Password: ${password}`);
  console.log(`Remember: ${remember}`);
  console.log("------------------------------\n");


  res.status(200).json({
    status: "success",
    message: "Credentials received by the backend.",
  });
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
