import Service from "../models/service.model.js";
import extend from "lodash/extend.js";
import errorHandler from "./error.controller.js";

const create = async (req, res) => {
  try {
    const service = new Service(req.body);
    await service.save();
    return res.status(201).json({
      message: "Service successfully created!",
      service,
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const list = async (_req, res) => {
  try {
    const services = await Service.find().sort({ _id: 1 });
    return res.json(services);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const serviceByID = async (req, res, next, id) => {
  try {
    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }
    req.profile = service;
    return next();
  } catch {
    return res.status(400).json({ error: "Could not retrieve service" });
  }
};

const read = (req, res) => res.json(req.profile);

const update = async (req, res) => {
  try {
    const service = extend(req.profile, req.body);
    await service.save();
    return res.json(service);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const remove = async (req, res) => {
  try {
    const deletedService = await req.profile.deleteOne();
    return res.json(deletedService);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const removeAll = async (_req, res) => {
  try {
    await Service.deleteMany();
    return res.json({ message: "All services successfully deleted" });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

export default { create, list, read, update, remove, removeAll, serviceByID };
