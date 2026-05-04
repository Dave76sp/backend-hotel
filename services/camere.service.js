const camereModel = require("../models/camere");

const getCamere = async () => {
  return await camereModel.getAllCamere();
};

const createCamera = async (data) => {
  return await camereModel.createCamera(data);
};

const getCameraById = async (id) => {
  return await camereModel.getCameraById(id);
};

const deleteCamera = async (id) => {
  return await camereModel.deleteCamera(id);
};

module.exports = {
  getCamere,
  createCamera,
  getCameraById,
  deleteCamera
};