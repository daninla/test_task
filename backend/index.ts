import http from "node:http";
import "dotenv/config";
import app from "./src/app.js";
import { sequelize } from "./src/db/models/index.js";

const port = Number(process.env.PORT ?? 5000);

await sequelize.authenticate();
console.log("Database connected");
await sequelize.sync();
console.log("Database synced");

http.createServer(app).listen(port, () => {
  console.log(`Server on http://localhost:${port}`);
});
