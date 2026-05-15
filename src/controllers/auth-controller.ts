import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export const registrarUsuario = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;

        const usuarioExistente = await User.findOne({ username });
        if (usuarioExistente) {
             res.status(400).json({ error: "El usuario ya existe" });
             return;
        }

        const salt = await bcrypt.genSalt(10);
        const passwordEncriptada = await bcrypt.hash(password, salt);

        const nuevoUsuario = new User({
            username: username,
            password: passwordEncriptada
        });

        await nuevoUsuario.save();

        res.status(201).json({ mensaje: "Usuario registrado exitosamente" });
    } catch (error: any) {
        res.status(500).json({ error: "Error en el servidor", detalle: error.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;

        const usuario = await User.findOne({ username });
        if (!usuario) {
             res.status(400).json({ error: "Credenciales inválidas" });
             return;
        }

        const esValida = await bcrypt.compare(password, usuario.password);
        if (!esValida) {
             res.status(400).json({ error: "Credenciales inválidas" });
             return;
        }

        const payload = {
            id: usuario._id,
            username: usuario.username
        };

        const secret = process.env.JWT_SECRET;
        if (!secret) throw new Error("JWT_SECRET no está definido en .env");

        const token = jwt.sign(payload, secret, { expiresIn: '8h' });

        res.json({
            mensaje: "Login exitoso",
            token: token
        });
    } catch (error) {
        res.status(500).json({ error: "Error en el login" });
    }
};