import { createContext } from 'react';
import type { Product } from '../types/Product';

type CardItem = {
    product: Product;
    quantity: number;
};

type CardContextType = {
    cardItems: CardItem[];
    addToCard: (product: Product, quantity: number) => void;
    removeFromCard: (productId: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
};

export const CardContext = createContext<CardContextType>({
    cardItems: [],
    addToCard: () => {},
    removeFromCard: () => {},
    updateQuantity: () => {},
});
