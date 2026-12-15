/** ***************
* Category component displays the posts for a particular category.
**************** */

import './Category.css';

import { ImageList } from '@mui/material';
import ThumbnailRenderer from 'components/ThumbnailRenderer/ThumbnailRenderer';
import { observer } from 'mobx-react';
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

    return (
        <>
            <ImageList
                gap={0}
                rowHeight={(window.innerHeight - 64) / 2}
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

export default observer(Category);
