import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { payload, inventory_check } from "./warehousedb.js";
import { fileURLToPath } from "url";

//instance
dotenv.config({ path: "./.env" });
const app = express();

// // Setup for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// console.log(process.env.MONGO_URI);
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/api/create_location", async (req, res) => {
  const {} = req.body;
  const answer = storage;
  if (location.find((l) => l.location_code)) {
    return res.status(400).json({ error: " already existing" });
  } else {
    res.send(
      `
        <p>Success: True</p>
        <p>message: Location created succesfully</p>
        <p>Data:  <ul>
         <li> location_code: ${l.location_code}</li>
         <li> parent_location_code: ${l.parent_location_code}</li>
         <li> type: ${answer}</li>
        </ul>
        `
    );
  }
});

app.get("/api/warehouse/tree/:id", async (req, res) => {
  const id = req.body;
  const l = payload.location_code;

  function addchild(id, l) {
    const length = location_code.length;
    while (length > 0) {}
    let warehouse_code = {};
    //to find the matching initial subset of warehouse code in location code.
    if (location_code.match(warehouse_code)) {
    } else {
      throw error("");
    }
  }
});

app.post("/api/transactions/delivery", async (req, res) => {});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));
