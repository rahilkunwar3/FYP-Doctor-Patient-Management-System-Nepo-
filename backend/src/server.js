const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const app = require("./app");
const connectDB = require("./config/db");
const { PORT } = require("./config/env");

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`🚀 Nepo Server running on http://localhost:${PORT}`),
  );
});
