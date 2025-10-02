import { createApp } from "./app.js";
import { connectDB } from "./db/index.js";
import { env } from "./config/env.js";

const start = async () => {
  await connectDB();

  const app = createApp();
  app.listen(env.PORT, () => {
    console.log(`🚀 Server running at http://localhost:${env.PORT}`);
  });
};

start();
