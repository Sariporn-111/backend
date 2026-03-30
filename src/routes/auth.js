import { Elysia } from "elysia";  // ✅ เพิ่มบรรทัดนี้
import { register, login } from "../controllers/authController.js";

export default new Elysia({ prefix: "/auth" })
    .post("/register", (ctx) => {
        console.log("ctx:", ctx)
        console.log("body:", ctx.body)
        return register(ctx)
    })
    .post("/login", login);