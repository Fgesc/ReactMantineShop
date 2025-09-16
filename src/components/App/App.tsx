import { useState, useCallback, useEffect } from 'react';
import { Header } from '../Header';
import { Main } from '../Main';
import { CardModal } from '../CardModal';
import { CardProvider } from '../../providers/CardProvider';
import { CustomLoader } from '../../ui/Loader';
import type { Product } from '../../types/Product';
import ProductService from '../../api/ProductService';
import { useFetching } from '../../hooks/useFetching';

function App() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isOpenModal, setIsOpenModal] = useState(false);

    const loadProducts = useCallback(async () => {
        const newProduct = await ProductService.getAll();
        setProducts(newProduct);
    }, []);

    const [fetchProduct, isProductLoading, productError] = useFetching(loadProducts);

    useEffect(() => {
        fetchProduct();

        const interval = setInterval(() => {
            fetchProduct();
            console.log('вызвалась с интервалом 10 секунд');
        }, 10000);

        return () => {
            clearInterval(interval);
        };
    }, []);

    return (
        <CardProvider>
            <Header setIsOpenModal={setIsOpenModal} isOpenModal={isOpenModal} />
            {productError && (
                <h1 data-testid="app-error-message">Произошла ошибка: {productError}</h1>
            )}
            <Main products={products} />
            {isProductLoading && <CustomLoader />}
            <CardModal isOpenModal={isOpenModal} onClose={() => setIsOpenModal(false)} />
        </CardProvider>
    );
}

export default App;
