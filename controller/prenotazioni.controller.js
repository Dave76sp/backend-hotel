const prenotazioniService = require("../services/prenotazioni.services");

const createPrenotazione = async (req, res, next) => {
  try {
    const prenotazione = await prenotazioniService.createPrenotazione(req.body);
    res.status(201).json(prenotazione);
  } catch (error) {
    next(error);
  }
};

const getPrenotazioni = async (req, res, next) => {
  try {
    const prenotazioni = await prenotazioniService.getPrenotazioni();
    res.json(prenotazioni);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPrenotazione,
  getPrenotazioni
};