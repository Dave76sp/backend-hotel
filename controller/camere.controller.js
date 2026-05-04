const camereService = require("../services/camere.service");

const getCamere = async (req, res, next) => {
  try {
    const camere = await camereService.getCamere();
    res.json(camere);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCamere
};

const createCamera = async (req, res, next) => {
  try {
    const nuovaCamera = await camereService.createCamera(req.body);
    res.status(201).json(nuovaCamera);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCamere,
  createCamera
};

const getCameraById = async (req, res, next) => {
  try {
    const camera = await camereService.getCameraById(req.params.id);

    if (!camera) {
      return res.status(404).json({ message: "Camera non trovata" });
    }

    res.json(camera);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCamere,
  createCamera,
  getCameraById
};

const deleteCamera = async (req, res, next) => {
  try {
    const cameraEliminata = await camereService.deleteCamera(req.params.id);

    if (!cameraEliminata) {
      return res.status(404).json({ message: "Camera non trovata" });
    }

    res.json({
      message: "Camera eliminata correttamente",
      camera: cameraEliminata
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCamere,
  createCamera,
  getCameraById,
  deleteCamera
};