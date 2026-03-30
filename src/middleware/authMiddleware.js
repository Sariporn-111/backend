import jwt from "jsonwebtoken";

export const authMiddleware = (ctx) => {
    const authHeader = ctx.headers?.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        ctx.set.status = 403;
        return { error: "Access denied. No token provided." };
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, "secretkey");
        ctx.user = decoded;
    } catch (err) {
        ctx.set.status = 403;
        return { error: "Invalid token." };
    }
};