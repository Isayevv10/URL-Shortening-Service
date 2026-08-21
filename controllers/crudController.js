const { nanoid } = require("nanoid");
const db = require("../config/db");
const validateInput = require("../utils/validateInput");

const createController = async (req, res) => {
  try {
    const { url: originalUrl } = req.body;

    if (!validateInput(originalUrl)) {
      return res.status(400).json({
        message: "URL is required",
      });
    }

    const findExistingUrlQuery =
      "SELECT id, shortCode FROM shortURLs WHERE url = ?";
    const [existingUrls] = await db.query(findExistingUrlQuery, [originalUrl]);

    if (existingUrls.length > 0) {
      const existingUrl = existingUrls[0];

      return res.status(200).json({
        message: "This URL already exists",
        data: {
          id: existingUrl.id,
          url: originalUrl,
          shortCode: existingUrl.shortCode,
        },
      });
    }

    const shortCode = nanoid(6);

    const insertUrlQuery =
      "INSERT INTO shortURLs (url, shortCode) VALUES (?, ?)";
    const [insertResult] = await db.query(insertUrlQuery, [
      originalUrl,
      shortCode,
    ]);

    return res.status(201).json({
      message: "Short URL created successfully",
      data: {
        id: insertResult.insertId,
        url: originalUrl,
        shortCode: shortCode,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to create short URL",
    });
  }
};

const retrieveOriginalURL = async (req, res) => {
  try {
    const { url: shortCode } = req.params;

    if (!validateInput(shortCode)) {
      return res.status(400).json({
        message: "shortCode is required",
      });
    }

    const findUrlQuery = "SELECT * FROM shortURLs WHERE shortCode = ?";

    const [urls] = await db.query(findUrlQuery, [shortCode]);
    if (urls.length === 0) {
      return res.status(404).json({
        message: "Short URL not found",
      });
    }

    const increaseAccessCountQuery =
      "UPDATE shortURLs SET accessCount = accessCount + 1 WHERE shortCode = ?";
    await db.query(increaseAccessCountQuery, [shortCode]);

    return res.redirect(urls[0].url);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const updateShortURL = async (req, res) => {
  try {
    const { url: shortCode } = req.params;
    const { url: longUrl } = req.body;

    if (!validateInput(shortCode) || !validateInput(longUrl)) {
      return res.status(400).json({
        message: "shortCode or URL is not provided",
      });
    }

    const isShortCodeExistQuery = "SELECT * FROM shortURLs WHERE shortCode = ?";
    const [result] = await db.query(isShortCodeExistQuery, [shortCode]);

    if (result.length === 0) {
      return res.status(404).json({
        message: "URL with this ID not found",
      });
    }

    const updatedQuery = "UPDATE shortURLs SET url = ? WHERE shortCode = ?";
    await db.query(updatedQuery, [longUrl, shortCode]);

    const [updatedRows] = await db.query(
      "SELECT * FROM shortURLs WHERE shortCode = ?",
      [shortCode],
    );

    return res.status(200).json({
      message: "URL is updated",
      data: {
        id: updatedRows[0].id,
        url: updatedRows[0].url,
        shortCode: updatedRows[0].shortCode,
        createdAt: updatedRows[0].createdAt,
        updatedAt: updatedRows[0].updatedAt,
        accessCount: updatedRows[0].accessCount,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      statusCode: 500,
      message: "Error happened",
    });
  }
};

const deleteURL = async (req, res) => {
  try {
    const { shortCode } = req.params;

    if (!validateInput(shortCode)) {
      return res.status(400).json({
        message: "shortCode is required",
      });
    }

    const [existingShortCode] = await db.query(
      "SELECT shortCode FROM shortURLs WHERE shortCode = ?",
      [shortCode],
    );

    if (existingShortCode.length === 0) {
      return res.status(404).json({
        message: "Short URL not found",
      });
    }

    const deleteURLQuery = "DELETE FROM shortURLs WHERE shortCode = ?";
    await db.query(deleteURLQuery, [shortCode]);

    return res.status(204).json({
      message: "URL is deleted succesfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      statusCode: 500,
      message: "Error happened",
    });
  }
};

const getURLStats = async (req, res) => {
  try {
    const { shortCode } = req.params;

    if (!validateInput(shortCode)) {
      return res.status(400).json({
        message: "shortCode is required",
      });
    }

    const query = "SELECT * FROM shortURLs WHERE shortCode = ?";
    const [result] = await db.query(query, [shortCode]);

    if (result.length === 0) {
      return res.status(404).json({
        message: "URL not found",
      });
    }

    return res.status(200).json({
      message: "Success",
      data: result[0],
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      statusCode: 500,
      message: "Error happened",
    });
  }
};

module.exports = {
  createController,
  retrieveOriginalURL,
  updateShortURL,
  deleteURL,
  getURLStats,
};
