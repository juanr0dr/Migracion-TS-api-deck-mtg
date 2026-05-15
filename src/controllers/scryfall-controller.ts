// Interfaz para definir qué esperamos de la función
export interface IScryfallResult {
    card_id: string;
    name: string;
    image?: string;
    type: string;
}

export const buscarCartaScryfall = async (nombreCarta: string): Promise<IScryfallResult | null> => {
    try {
        const url = `https://api.scryfall.com/cards/named?exact=${encodeURIComponent(nombreCarta)}`;
        const respuesta = await fetch(url);

        if (respuesta.status === 404) {
            return null;
        }

        const datos = await respuesta.json();

        return {
            card_id: datos.id,
            name: datos.name,
            image: datos.image_uris?.normal,
            type: datos.type_line
        };
    } catch (error) {
        console.error("Error consultando Scryfall:", error);
        throw new Error("No se pudo conectar con el servicio de cartas");
    }
};