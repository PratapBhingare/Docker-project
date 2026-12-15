import express from "express";
import morgan from "morgan";
import { sendResponse } from "../utils/response.utils.js";

const app = express();
app.use(morgan("dev"));

app.get("/", (req, res) => {
  sendResponse(res, 200, "Hi from server");
});

export default app;
