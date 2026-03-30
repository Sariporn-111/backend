import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import userRoutes from "./routes/user.js";
import authRoutes from "./routes/auth.js";

const app = new Elysia()
  .use(swagger({
    documentation: {
      info: {
        title: "API Documentation",
        version: "1.0.0"
      }
    }
  }))
  .use(authRoutes)
  .use(userRoutes)
  .listen(3000);

console.log("Server running at http://localhost:3000");
console.log("API Doc: http://localhost:3000/swagger");
