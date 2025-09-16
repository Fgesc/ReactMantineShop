import { render } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { CardProvider } from '../providers/CardProvider';

export function customRender(ui: React.ReactElement, options = {}) {
    const AllProviders = ({ children }: { children: React.ReactNode }) => (
        <MantineProvider>
            <CardProvider>{children}</CardProvider>
        </MantineProvider>
    );

    return render(ui, {
        wrapper: AllProviders,
        ...options,
    });
}
