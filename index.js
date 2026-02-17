require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({ message: "Sum App Running" });
});

app.post("/sum", (req, res) => {
  const { num1, num2 } = req.body;

  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return res.status(400).json({ error: "num1 and num2 must be numbers" });
  }

  const result = num1 + num2;

  res.json({
    success: true,
    result
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
