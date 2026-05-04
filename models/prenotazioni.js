const pool = require("../config/db");

const createPrenotazione = async (data) => {
  const { utente_id, camera_id, data_checkin, data_checkout } = data;

  const result = await pool.query(
    `INSERT INTO prenotazioni 
     (utente_id, camera_id, data_checkin, data_checkout)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [utente_id, camera_id, data_checkin, data_checkout]
  );

  return result.rows[0];
};

const getPrenotazioni = async () => {
  const result = await pool.query("SELECT * FROM prenotazioni ORDER BY id ASC");
  return result.rows;
};

module.exports = {
  createPrenotazione,
  getPrenotazioni
};