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
app.post("/hubspot/action", (req, res) => {
  try {
    const { num1, num2 } = req.body.inputFields || {};

    const number1 = Number(num1);
    const number2 = Number(num2);

    if (isNaN(number1) || isNaN(number2)) {
      return res.status(400).json({
        error: "num1 and num2 must be numbers"
      });
    }

    const result = number1 + number2;

    res.json({
      outputFields: {
        sumResult: result
      }
    });

  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
