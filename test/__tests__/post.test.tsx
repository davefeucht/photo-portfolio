import { render, screen, waitFor } from '@testing-library/react';
import Categories from 'components/Categories/Categories';
import Category from 'components/Category/Category';
import Post from 'components/Post/Post';
import * as React from 'react';
import { createRoutesStub } from 'react-router';
import StateStore from 'StateStore/store';
import { StoreContext } from 'utils/StoreContext';

import { categories, categoriesWithPosts, postsWithTagNames, visiblePost } from '../data/testData';

jest.mock('utils/WordpressAPI');

describe("Post", () => {
    it('Post displays', async () => {
        const store = new StateStore();
        store.setScreenInfo(500, 500);
        const StubRouter = createRoutesStub([
            {
                id: "categories",
                index: true,
                Component: Categories,
                HydrateFallback: () => <div>Loading categories...</div>,
                loader: async () => {
                    return (categories);
                }
            },
            {
                id: "category",
                path: "category/:categoryId",
                Component: Category,
                HydrateFallback: () => <div>Loading category...</div>,
                loader: async () => {
                    return (categoriesWithPosts[0]);
                },
                children: [
                    {
                        id: "post",
                        path: "post/:postId",
                        Component: Post,
                        HydrateFallback: () => <div>Loading post...</div>,
                        loader: async () => {
                            return (postsWithTagNames[0]);
                        }
                    }
                ]
            }
        ]);

        const { container } = render(
            <StoreContext.Provider value={store}>
                <StubRouter initialEntries={["/category/1/post/1"]} />
            </StoreContext.Provider>
        );

        await waitFor(() => expect(screen.getByText(visiblePost.postTitle)).toBeInTheDocument());
        expect(container.firstChild).toMatchSnapshot();
    });
});
