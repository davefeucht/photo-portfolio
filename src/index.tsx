/*
 * Index which includes the PhotoPortfolio component
*/

import './assets/stylesheets/main.scss';

import { StyledEngineProvider, ThemeProvider } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';
import Categories from 'components/Categories/Categories';
import Category from 'components/Category/Category';
import LoadingSpinner from 'components/LoadingSpinner/LoadingSpinner';
import Page from 'components/Page/Page';
import PhotoPortfolio from 'components/PhotoPortfolio/PhotoPortfolio';
import Post from 'components/Post/Post';
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router';
import { MUITheme } from 'theme/theme';
import { StoreContext } from 'utils/StoreContext';
import { CategoryRouteResponse, PostRouteResponse } from 'utils/types';
import WordpressAPI from 'utils/WordpressAPI';

import StateStore from './StateStore/store';

const store = new StateStore();
const rootNode = document.getElementById('application-container');
if (rootNode) {
    store.setApplicationRoot(rootNode);
}

const api = new WordpressAPI('throughapinhole.com');

const root = createRoot(store.applicationRoot);

const router = createHashRouter([
    {
        path: "/",
        element: <PhotoPortfolio />,
        children: [
            {
                id: "categories",
                index: true,
                element: <Categories />,
                hydrateFallbackElement: <LoadingSpinner />,
                loader: async () => await api.getCategories()
            },
            {
                id: "category",
                path: "category/:categoryId",
                element: <Category />,
                hydrateFallbackElement: <LoadingSpinner />,
                loader: async ({ params }): Promise<CategoryRouteResponse> => {
                    const posts = await api.getPosts(params.categoryId);
                    const categoryName = (await api.getCategory(params.categoryId)).name;
                    const imageUrls = await Promise.all(
                        posts.map(post => api.getPostImage(post.featured_media))
                    );

                    return ({
                        posts,
                        categoryName,
                        imageUrls
                    });
                },
                children: [
                    {
                        id: "post",
                        index: true,
                        path: "post/:postId",
                        element: <Post />,
                        hydrateFallbackElement: <LoadingSpinner />,
                        loader: async ({ params }): Promise<PostRouteResponse> => {
                            const post = await api.getPost(params.postId);
                            const tagNames = await api.getTagNames(post.tags);
                            const postImageUrl = await api.getPostImage(post.featured_media);

                            return ({
                                post,
                                tagNames,
                                postImageUrl
                            })
                        }
                    }
                ]
            },
            {
                id: "page",
                path: "page/:pageId",
                element: <Page />,
                hydrateFallbackElement: <LoadingSpinner />,
                loader: async ({ params }) => await api.getPage(params.pageId)
            }
        ]
    }
]);

// Render the PhotoPortfolio component in the 'photo-portfolio' container on the page.
root.render(
    <StyledEngineProvider injectFirst>
        <ThemeProvider theme={MUITheme}>
            <StoreContext value={store}>
                <CssBaseline />
                <RouterProvider router={router} />
            </StoreContext>
        </ThemeProvider>
    </StyledEngineProvider>
);
