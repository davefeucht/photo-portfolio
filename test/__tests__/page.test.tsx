import { render, screen, waitFor } from '@testing-library/react';
import Page from 'components/Page/Page';
import * as React from 'react';
import { createRoutesStub } from 'react-router';
import StateStore from 'StateStore/store';
import { StoreContext } from 'utils/StoreContext';

import { pages } from '../data/testData';

jest.mock('../../src/utils/WordpressAPI');

test('Page displays', async () => {
    const store = new StateStore();

    const StubRouter = createRoutesStub([
        {
            id: "page",
            path: "page/:pageId",
            Component: Page,
            HydrateFallback: () => <div>Loading page...</div>,
            loader: async () => {
                return (pages[0]);
            }
        }
    ]);

    const { container } = render(
        <StoreContext.Provider value={store}>
            <StubRouter initialEntries={["/page/1"]} />
        </StoreContext.Provider>
    );

    await waitFor(() => expect(screen.getByText(pages[0].title.rendered)).toBeInTheDocument());
    expect(container.firstChild).toMatchSnapshot();
});
