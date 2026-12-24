/** ***************
* Categories component displays a list of existing photo categories 
* and makes them clickable to display just a single category.
**************** */

import './Categories.css';

import ImageList from '@mui/material/ImageList';
import { observer } from 'mobx-react';
import * as React from 'react';
import { useRouteLoaderData } from 'react-router';

import { Category } from '../../utils/types';
import CategoryThumbnail from '../CategoryThumbnail/CategoryThumbnail';

const Categories: React.FC = () => {
    const categories = useRouteLoaderData<Category[]>("categories");

    if (!categories) {
        return (<></>);
    }

    return (
        <ImageList
            gap={0}
            cols={4}
            variant="standard"
            rowHeight={(window.innerHeight - 64) / 2}
            sx={{ margin: 0, width: "100vw", height: "100%" }}
        >
            {categories.map(category => {
                return (
                    <CategoryThumbnail key={category.id} id={category.id} name={category.name} />
                );
            })}
        </ImageList>
    );
};

Categories.displayName = 'Categories';

export default observer(Categories);
