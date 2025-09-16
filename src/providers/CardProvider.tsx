import type { Product } from '../types/Product';
import { CardContext } from '../contexts/CardContext';
import { useLocalStorage } from '@mantine/hooks';

type CardItem = {
    product: Product;
    quantity: number;
};

type CardProviderProps = {
    children: React.ReactNode;
};

export const CardProvider = ({ children }: CardProviderProps) => {
    const [cardItems, setCardItems] = useLocalStorage<CardItem[]>({
        key: 'cardItems',
        defaultValue: [],
    });

    const addToCard = (product: Product, quantity: number = 1) => {
        setCardItems(prev => {
            const existingItem = prev.find(item => item.product.id === product.id);
            if (existingItem) {
                return prev.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { product, quantity }];
        });
    };

    const removeFromCard = (productId: number) => {
        setCardItems(prev => prev.filter(item => item.product.id !== productId));
    };

    const updateQuantity = (productId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCard(productId);
            return;
        }
        setCardItems(prev =>
            prev.map(item => (item.product.id === productId ? { ...item, quantity } : item))
        );
    };

    return (
        <CardContext.Provider value={{ cardItems, addToCard, removeFromCard, updateQuantity }}>
            {children}
        </CardContext.Provider>
    );
};
