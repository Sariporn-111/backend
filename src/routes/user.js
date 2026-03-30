import { Elysia } from "elysia";
import pool from "../config/db.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

export default new Elysia({ prefix: "/users" })

    // GET (ต้องมี token)
    .get("/", async (ctx) => {
        const auth = authMiddleware(ctx);
        if (auth?.error) return auth;

        const result = await pool.query("SELECT id, name, email, created_at FROM users"); // ✅ ไม่ return password
        return result.rows;
    })

    // POST
    .post("/", async ({ body }) => {
        const result = await pool.query(
            "INSERT INTO users(name, email, password) VALUES($1,$2,$3) RETURNING id, name, email, created_at",
            [body.name, body.email, body.password]
        );
        return result.rows[0];
    })

    // UPDATE (ต้องมี token)
    .put("/:id", async (ctx) => {
        const auth = authMiddleware(ctx);
        if (auth?.error) return auth;

        const { id } = ctx.params;
        const { name } = ctx.body;

        const result = await pool.query(
            "UPDATE users SET name=$1 WHERE id=$2 RETURNING id, name, email, created_at", // ✅ ไม่ return password
            [name, id]
        );
        return result.rows[0];
    })

    // DELETE (ต้องมี token)
    .delete("/:id", async (ctx) => {
        const auth = authMiddleware(ctx);
        if (auth?.error) return auth;

        await pool.query("DELETE FROM users WHERE id=$1", [ctx.params.id]);
        return { message: "Deleted" };
    });