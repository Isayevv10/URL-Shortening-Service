require("dotenv").config();
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const createRoute = require("./routes/createUrl");
const retrieveURL = require("./routes/retrieveUrl");
const updateShortUrl = require("./routes/updateUrl");
const deleteRoutes = require("./routes/deleteURL");
const urlStatsRoute = require("./routes/urlStats");

app.use("/api", createRoute);
app.use("/api", retrieveURL);
app.use("/api", updateShortUrl);
app.use("/api", deleteRoutes);
app.use("/api", urlStatsRoute);

app.listen(PORT, () => {
  console.log(`Server ${PORT} port ishleyir`);
});
