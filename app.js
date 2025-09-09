const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");
const routes = require("./routes.js");

const app = express();

// Middlewares
app.use(helmet());
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

app.use("/api", routes);

app.listen(4000, () => {
  console.log(`🚀 Server running on http://localhost:${4000}`);
});
