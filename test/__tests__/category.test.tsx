import { render, screen, waitFor } from '@testing-library/react';
import Category from 'components/Category/Category';
import * as React from 'react';
import { createRoutesStub } from 'react-router';
import StateStore from 'StateStore/store';
import { StoreContext } from 'utils/StoreContext';

import { categories, categoriesWithPosts } from '../data/testData';

jest.mock('../../src/utils/WordpressAPI');

beforeEach(() => {
    jest.clearAllMocks();
});

test('Category displays', async () => {
    const store = new StateStore();
    store.setCategoryList(categories)
    const StubRouter = createRoutesStub([
        {
            id: "category",
            path: "category/:categoryId",
            Component: Category,
            HydrateFallback: () => <div>Loading category...</div>,
            loader: async () => {
                return (categoriesWithPosts[0]);
            }
        }
    ]);

    const { container } = render(
        <StoreContext.Provider value={store}>
            <StubRouter initialEntries={["/category/1"]} />
        </StoreContext.Provider>
    );

    await waitFor(() => expect(screen.getByLabelText(`post: ${categoriesWithPosts[0].posts[0].title.rendered}`)).toBeInTheDocument());
    categoriesWithPosts[0].posts.forEach(post => {
        expect(screen.getByLabelText(`post: ${post.title.rendered}`)).toBeInTheDocument();
    });
    expect(container.firstChild).toMatchSnapshot();
});
