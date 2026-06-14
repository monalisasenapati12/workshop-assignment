import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/enquiry", (req, res) => {
  const { name, email, phone } = req.body;

  res.json({
    success: true,
    message: "Form Submitted Successfully",
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});