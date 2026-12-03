import http from "http";
import "dotenv/config";
import app from "./src/app.js";
import { sequelize } from "./src/db/models/index.js";

const PORT = process.env.PORT || 5000;

await sequelize.authenticate();
console.log("Database connected");
await sequelize.sync();
console.log("Database synced");

http.createServer(app).listen(PORT, () => {
  console.log(`Server on http://localhost:${PORT}`);
});
