import express from "express";
import cors from "cors";
import carRoutes from "./routes/carRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/", (req, res) => {
  res.send("Welcome to the Car API!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});