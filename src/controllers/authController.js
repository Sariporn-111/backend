import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

export const register = async ({ body }) => {
    const hashed = await bcrypt.hash(body.password, 10);
    const result = await pool.query(
        "INSERT INTO users(name, email, password) VALUES($1,$2,$3) RETURNING *",
        [body.name, body.email, hashed]
    );
    return result.rows[0];
};

export const login = async ({ body }) => {
    const result = await pool.query(
        "SELECT * FROM users WHERE email=$1",
        [body.email]
    );
    const user = result.rows[0];
    if (!user) return { error: "User not found" };

    const match = await bcrypt.compare(body.password, user.password);
    if (!match) return { error: "Wrong password" };

    // ✅ สร้าง token แล้ว return กลับไป
    const token = jwt.sign(
        { id: user.id, email: user.email },
        "secretkey",
        { expiresIn: "1d" }
    );

    return { message: "Login success", token };
};