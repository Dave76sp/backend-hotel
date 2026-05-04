const express = require("express");
const router = express.Router();

const prenotazioniController = require("../controller/prenotazioni.controller");

router.get("/", prenotazioniController.getPrenotazioni);
router.post("/", prenotazioniController.createPrenotazione);

module.exports = router;