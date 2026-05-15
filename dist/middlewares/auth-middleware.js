import jwt from 'jsonwebtoken';
export const verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        res.status(401).json({ error: "Acceso denegado. No se proporcionó un token." });
        return;
    }
    try {
        const secret = process.env.JWT_SECRET;
        if (!secret)
            throw new Error("JWT_SECRET no definido");
        const verificado = jwt.verify(token, secret);
        req.user = verificado;
        next();
    }
    catch (error) {
        res.status(403).json({ error: "Token inválido o expirado." });
    }
};
