const app = require("./app");
const connectDB = require("./config/db");
const { PORT } = require("./config/env");

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`🚀 Nepo Server running on http://localhost:${PORT}`),
  );
});
