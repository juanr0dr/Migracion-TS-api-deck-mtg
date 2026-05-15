import { Request, Response } from 'express';
import { Deck } from '../models/Deck.js';
import { buscarCartaScryfall } from './scryfall-controller.js';

export const crearMazo = async (req: Request, res: Response) => {
    try {
        const { name, format, description } = req.body;

        if (!name || !format) {
             res.status(400).json({ error: "El nombre y el formato son obligatorios." });
             return;
        }

        const userId = (req as any).user.id;

        const nuevoMazo = new Deck({
            name,
            format,
            description,
            user_id: userId
        });

        await nuevoMazo.save();
        res.status(201).json({ mensaje: "Mazo creado exitosamente", mazo: nuevoMazo });
    } catch (error) {
        res.status(500).json({ error: "Error al crear el mazo" });
    }
};

export const obtenerMisMazos = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const mazos = await Deck.find({ user_id: userId })
            .populate('user_id', 'username -_id')
            .lean();

        res.json(mazos);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener los mazos" });
    }
};

export const agregarCartaAlMazo = async (req: Request, res: Response) => {
    try {
        const { idMazo } = req.params;
        const { nombreCarta, cantidad } = req.body;

        const qty = cantidad ? parseInt(cantidad as string) : 1;

        const infoCarta = await buscarCartaScryfall(nombreCarta);
        if (!infoCarta) {
             res.status(404).json({ error: "Carta no encontrada en Scryfall" });
             return;
        }

        const userId = (req as any).user.id;
        const mazo = await Deck.findOne({ _id: idMazo, user_id: userId });
        
        if (!mazo) {
             res.status(403).json({ error: "No tienes permiso sobre este mazo" });
             return;
        }

        const indiceCarta = mazo.cards.findIndex(c => c.card_id === infoCarta.card_id);

        if (indiceCarta > -1) {
            mazo.cards[indiceCarta].quantity += qty;
        } else {
            mazo.cards.push({
                card_id: infoCarta.card_id,
                name: infoCarta.name,
                quantity: qty,
                section: 'mainboard' // Aseguramos el campo obligatorio de la interfaz
            });
        }

        await mazo.save();
        res.json({ mensaje: "Mazo actualizado correctamente", mazo });
    } catch (error) {
        res.status(500).json({ error: "Error al procesar la carta" });
    }
};

export const eliminarMazo = async (req: Request, res: Response) => {
    try {
        const { idMazo } = req.params;
        const userId = (req as any).user.id;

        const mazoEliminado = await Deck.findOneAndDelete({ _id: idMazo, user_id: userId });

        if (!mazoEliminado) {
             res.status(404).json({ error: "Mazo no encontrado o no tienes permisos para eliminarlo" });
             return;
        }

        res.json({ mensaje: "Mazo eliminado y devuelto al vacío" });
    } catch (error) {
        res.status(500).json({ error: "Error al intentar eliminar el mazo" });
    }
};

export const eliminarCartaDeMazo = async (req: Request, res: Response) => {
    try {
        const { idMazo, idCarta } = req.params;
        const cantidadRestar = parseInt(req.query.cantidad as string);
        const userId = (req as any).user.id;

        const mazo = await Deck.findOne({ _id: idMazo, user_id: userId });
        if (!mazo) {
             res.status(403).json({ error: "No tienes permiso" });
             return;
        }

        const cartaIndex = mazo.cards.findIndex(c => c.card_id === idCarta);
        if (cartaIndex === -1) {
             res.status(404).json({ error: "Carta no encontrada en el mazo" });
             return;
        }

        if (!isNaN(cantidadRestar) && cantidadRestar < mazo.cards[cartaIndex].quantity) {
            mazo.cards[cartaIndex].quantity -= cantidadRestar;
        } else {
            mazo.cards.splice(cartaIndex, 1);
        }

        await mazo.save();
        res.json({ mensaje: "Inventario de carta actualizado", mazo });

    } catch (error) {
        console.error("Error en eliminarCartaDeMazo:", error);
        res.status(500).json({ error: "Error al modificar la carta" });
    }
};

export const actualizarMazo = async (req: Request, res: Response) => {
    try {
        const { idMazo } = req.params;
        const { name, format, description } = req.body;
        const userId = (req as any).user.id;

        const mazo = await Deck.findOneAndUpdate(
            { _id: idMazo, user_id: userId },
            { name, format, description },
            { new: true, runValidators: true }
        );

        if (!mazo) {
             res.status(404).json({ error: "Mazo no encontrado" });
             return;
        }

        res.json({ mensaje: "Mazo actualizado con éxito", mazo });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar el mazo" });
    }
};