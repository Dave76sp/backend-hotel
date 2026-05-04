const pool = require("../config/db");

const getAllCamere = async () => {
  const result = await pool.query("SELECT * FROM camere ORDER BY id ASC");
  return result.rows;
};

const createCamera = async (camera) => {
  const { numero, tipo, prezzo } = camera;

  const result = await pool.query(
    "INSERT INTO camere (numero, tipo, prezzo) VALUES ($1, $2, $3) RETURNING *",
    [numero, tipo, prezzo]
  );

  return result.rows[0];
};

const getCameraById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM camere WHERE id = $1",
    [id]
  );

  return result.rows[0];
};

const deleteCamera = async (id) => {
  const result = await pool.query(
    "DELETE FROM camere WHERE id = $1 RETURNING *",
    [id]
  );

  return result.rows[0];
};

module.exports = {
  getAllCamere,
  createCamera,
  getCameraById,
  deleteCamera
};