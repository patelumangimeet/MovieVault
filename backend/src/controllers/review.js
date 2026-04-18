const mongoose = require("mongoose");
const Review = require("../models/review");

exports.getAll = async (req, res, next) => {
  try {
    const reviews = await Review.find()
      .populate("movie", "title")
      .populate("author", "username")
      .sort({ createdAt: -1 });

    return res.status(200).json(reviews);
  } catch (err) {
    return next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate("movie", "title")
      .populate("author", "username");

    if (!review) {
      return res.status(404).json({ message: "review not found" });
    }

    return res.status(200).json(review);
  } catch (err) {
    return next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { content, score, movie } = req.body;

    if (!content) {
      return res.status(400).json({ message: "content is required" });
    }
    if (!Number.isFinite(Number(score)) || Number(score) < 1 || Number(score) > 5) {
      return res.status(400).json({ message: "score must be between 1 and 5" });
    }
    if (!mongoose.Types.ObjectId.isValid(movie)) {
      return res.status(400).json({ message: "movie must be a valid MongoDB ID" });
    }

    const review = await Review.create({
      content: String(content).trim(),
      score: Number(score),
      movie,
      author: req.user.id,
    });

    return res.status(201).json(review);
  } catch (err) {
    return next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { content, score, movie } = req.body;

    if (!content) {
      return res.status(400).json({ message: "content is required" });
    }
    if (!Number.isFinite(Number(score)) || Number(score) < 1 || Number(score) > 5) {
      return res.status(400).json({ message: "score must be between 1 and 5" });
    }
    if (!mongoose.Types.ObjectId.isValid(movie)) {
      return res.status(400).json({ message: "movie must be a valid MongoDB ID" });
    }

    const review = await Review.findOneAndUpdate(
      { _id: req.params.id, author: req.user.id },
      {
        content: String(content).trim(),
        score: Number(score),
        movie,
      },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({ message: "review not found" });
    }

    return res.status(200).json(review);
  } catch (err) {
    return next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const review = await Review.findOneAndDelete({ _id: req.params.id, author: req.user.id });
    if (!review) {
      return res.status(404).json({ message: "review not found" });
    }

    return res.status(200).json({ message: "review deleted" });
  } catch (err) {
    return next(err);
  }
};
