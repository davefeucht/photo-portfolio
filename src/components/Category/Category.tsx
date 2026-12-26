/** ***************
* Category component displays the posts for a particular category.
**************** */

import './Category.css';

import { ImageList } from '@mui/material';
import ThumbnailRenderer from 'components/ThumbnailRenderer/ThumbnailRenderer';
import * as React from 'react';
import {
    Outlet,
    useRouteLoaderData
} from 'react-router';

import { CategoryRouteResponse } from '../../utils/types';

const Category: React.FC = () => {
    const categoryData = useRouteLoaderData<CategoryRouteResponse>("category");

    if (!categoryData) {
        return (<></>);
    }

    const styles = window.getComputedStyle(document.body);
    const headerHeight = parseInt(styles.getPropertyValue('--title-bar-height') || '56px', 10);

    return (
        <>
            <ImageList
                gap={0}
                rowHeight={(window.innerHeight - headerHeight) / 2}
                cols={3}
                variant="standard"
                sx={{ margin: 0, width: "100vw", height: "100%" }}
            >
                {categoryData.posts.map((post, index) => {
                    return (
                        <ThumbnailRenderer
                            key={post.id.toString()}
                            name={post.title.rendered}
                            id={post.id}
                            thumbnailUrl={categoryData.imageUrls[index]}
                            variant="post"
                        />
                    );
                })}
            </ImageList>
            <Outlet />
        </>
    );
};

Category.displayName = 'Category';

export default Category;
