const express = require("express");
const authRouter = require("./auth");
const genreRouter = require("./genre");
const movieRouter = require("./movie");
const reviewRouter = require("./review");

const router = express.Router();

router.use("/auth", authRouter);
router.use("/genres", genreRouter);
router.use("/movies", movieRouter);
router.use("/reviews", reviewRouter);

module.exports = router;
