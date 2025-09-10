import express from "express";
import router from "./routes.js";

// membuat server
const app = express();
const port = 2807;

app.use(express.json());

app.use(router);

app.listen(port, () => {
  console.log(`server running at http://localhost:${port}`);
});
