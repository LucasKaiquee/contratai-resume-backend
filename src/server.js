import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import router from "./routes/resume.routers.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/resume", router);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));