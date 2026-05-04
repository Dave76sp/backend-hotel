const prenotazioniModel = require("../models/prenotazioni");

const createPrenotazione = async (data) => {
  return await prenotazioniModel.createPrenotazione(data);
};

const getPrenotazioni = async () => {
  return await prenotazioniModel.getPrenotazioni();
};

module.exports = {
  createPrenotazione,
  getPrenotazioni
};