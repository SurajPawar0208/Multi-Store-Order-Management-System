require("dotenv").config();

const express = require("express");

const http = require("http");

const cors = require("cors");

const connectDB =
  require("./config/db");

const orderRoutes =
  require("./routes/order.routes");

  const analyticsRoutes =
  require("./routes/analytics.routes");

  const archiveRoutes =
  require("./routes/archive.routes");

const {
  initSocket,
} = require("./socket/socket");

const app = express();

connectDB();

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());

app.use("/orders", orderRoutes);   

app.use(
  "/analytics",
  analyticsRoutes
);

app.use(
  "/archive-orders",
  archiveRoutes
);

const server =
  http.createServer(app);

initSocket(server);

app.get("/", (req, res) => {
  res.json({
    message: "Server Running"
  });
});

server.listen(
  process.env.PORT,
  () => {
    console.log(
      "Server Started"
    );
  }
);
