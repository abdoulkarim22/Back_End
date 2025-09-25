import express, { Request, Response } from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/monDB")
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.log(err));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello world !");
});

const PORT: number = 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
