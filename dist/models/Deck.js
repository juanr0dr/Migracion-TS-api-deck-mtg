import mongoose, { Schema } from 'mongoose';
const cardSchema = new Schema({
    card_id: { type: String, required: true },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, default: 1 },
    section: { type: String, enum: ['mainboard', 'sideboard'], default: 'mainboard' }
});
const deckSchema = new Schema({
    name: { type: String, required: true },
    format: { type: String, required: true },
    description: { type: String },
    user_id: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    cards: [cardSchema],
    is_public: { type: Boolean, default: false },
    is_legal: { type: Boolean, default: true }
}, {
    timestamps: true
});
export const Deck = mongoose.model('Deck', deckSchema);
