const Genre = require("../models/genre");

exports.getAll = async (req, res, next) => {
  try {
    const query = {};
    if (req.query.search) {
      query.name = { $regex: req.query.search, $options: "i" };
    }

    const genres = await Genre.find(query).populate("author", "username").sort({ name: 1 });
    return res.status(200).json(genres);
  } catch (err) {
    return next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const genre = await Genre.findById(req.params.id).populate("author", "username");
    if (!genre) {
      return res.status(404).json({ message: "genre not found" });
    }
    return res.status(200).json(genre);
  } catch (err) {
    return next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ message: "name is required" });
    }

    const genre = await Genre.create({
      name: String(name).trim(),
      description: description ? String(description).trim() : "",
      author: req.user.id,
    });

    return res.status(201).json(genre);
  } catch (err) {
    return next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ message: "name is required" });
    }

    const genre = await Genre.findOneAndUpdate(
      { _id: req.params.id, author: req.user.id },
      {
        name: String(name).trim(),
        description: description ? String(description).trim() : "",
      },
      { new: true }
    );

    if (!genre) {
      return res.status(404).json({ message: "genre not found" });
    }

    return res.status(200).json(genre);
  } catch (err) {
    return next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const genre = await Genre.findOneAndDelete({ _id: req.params.id, author: req.user.id });
    if (!genre) {
      return res.status(404).json({ message: "genre not found" });
    }

    return res.status(200).json({ message: "genre deleted" });
  } catch (err) {
    return next(err);
  }
};
