const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const camereRoutes = require("./routes/camere.routes");
require("dotenv").config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(limiter);

app.use("/api/camere", camereRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Backend Hotel avviato correttamente"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server avviato sulla porta ${PORT}`);
});

const prenotazioniRoutes = require("./routes/prenotazioni.routes");

app.use("/api/prenotazioni", prenotazioniRoutes);