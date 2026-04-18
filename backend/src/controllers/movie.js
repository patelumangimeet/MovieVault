const mongoose = require("mongoose");
const Movie = require("../models/movie");

function buildPaginationLinks(req, page, limit, totalPages) {
  const links = [];
  const base = `${req.protocol}://${req.get("host")}${req.baseUrl}${req.path}`;

  if (page > 1) {
    links.push(`<${base}?${new URLSearchParams({ ...req.query, page: String(page - 1), limit: String(limit) }).toString()}>; rel="prev"`);
  }
  if (page < totalPages) {
    links.push(`<${base}?${new URLSearchParams({ ...req.query, page: String(page + 1), limit: String(limit) }).toString()}>; rel="next"`);
  }

  return links.join(", ");
}

exports.getAll = async (req, res, next) => {
  try {
    const { search, sortBy, order, status, genre } = req.query;
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const sortOrder = order === "desc" ? -1 : 1;

    const query = {};

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (status) {
      if (!["watchlist", "watched"].includes(status)) {
        return res.status(400).json({ message: "status must be watchlist or watched" });
      }
      query.status = status;
    }

    if (genre) {
      if (!mongoose.Types.ObjectId.isValid(genre)) {
        return res.status(400).json({ message: "genre must be a valid MongoDB ID" });
      }
      query.genre = genre;
    }

    const sortableFields = ["title", "releaseYear", "rating", "createdAt"];
    const sort = sortableFields.includes(sortBy) ? { [sortBy]: sortOrder } : { createdAt: -1 };

    const total = await Movie.countDocuments(query);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const skip = (page - 1) * limit;

    const movies = await Movie.find(query)
      .populate("genre", "name")
      .populate("author", "username")
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const linkHeader = buildPaginationLinks(req, page, limit, totalPages);
    if (linkHeader) {
      res.set("Link", linkHeader);
    }

    res.set("X-Total-Count", String(total));
    return res.status(200).json({ page, limit, total, totalPages, data: movies });
  } catch (err) {
    return next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id)
      .populate("genre", "name")
      .populate("author", "username");

    if (!movie) {
      return res.status(404).json({ message: "movie not found" });
    }

    return res.status(200).json(movie);
  } catch (err) {
    return next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { title, description, releaseYear, status, rating, genre } = req.body;

    if (!title) {
      return res.status(400).json({ message: "title is required" });
    }
    if (!Number.isFinite(Number(releaseYear))) {
      return res.status(400).json({ message: "releaseYear must be a valid number" });
    }
    if (!["watchlist", "watched"].includes(status)) {
      return res.status(400).json({ message: "status must be watchlist or watched" });
    }
    if (!Number.isFinite(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
      return res.status(400).json({ message: "rating must be between 1 and 5" });
    }
    if (!mongoose.Types.ObjectId.isValid(genre)) {
      return res.status(400).json({ message: "genre must be a valid MongoDB ID" });
    }

    const movie = await Movie.create({
      title: String(title).trim(),
      description: description ? String(description).trim() : "",
      releaseYear: Number(releaseYear),
      status,
      rating: Number(rating),
      genre,
      author: req.user.id,
    });

    return res.status(201).json(movie);
  } catch (err) {
    return next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { title, description, releaseYear, status, rating, genre } = req.body;

    if (!title) {
      return res.status(400).json({ message: "title is required" });
    }
    if (!Number.isFinite(Number(releaseYear))) {
      return res.status(400).json({ message: "releaseYear must be a valid number" });
    }
    if (!["watchlist", "watched"].includes(status)) {
      return res.status(400).json({ message: "status must be watchlist or watched" });
    }
    if (!Number.isFinite(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
      return res.status(400).json({ message: "rating must be between 1 and 5" });
    }
    if (!mongoose.Types.ObjectId.isValid(genre)) {
      return res.status(400).json({ message: "genre must be a valid MongoDB ID" });
    }

    const movie = await Movie.findOneAndUpdate(
      { _id: req.params.id, author: req.user.id },
      {
        title: String(title).trim(),
        description: description ? String(description).trim() : "",
        releaseYear: Number(releaseYear),
        status,
        rating: Number(rating),
        genre,
      },
      { new: true }
    );

    if (!movie) {
      return res.status(404).json({ message: "movie not found" });
    }

    return res.status(200).json(movie);
  } catch (err) {
    return next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const movie = await Movie.findOneAndDelete({ _id: req.params.id, author: req.user.id });
    if (!movie) {
      return res.status(404).json({ message: "movie not found" });
    }

    return res.status(200).json({ message: "movie deleted" });
  } catch (err) {
    return next(err);
  }
};
