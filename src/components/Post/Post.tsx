/** **************
* Post component displays one individual Post in a modal
*************** */

import './Post.css';

import PostRenderer from 'components/Post/PostRenderer';
import { observer } from 'mobx-react';
import * as React from 'react';
import { useNavigate, useParams, useRouteLoaderData } from 'react-router';
import {
    getNextPost,
    getPreviousPost,
    postToVisiblePost
} from 'utils/PostHelper';
import { CategoryRouteResponse, Post, PostRouteResponse } from 'utils/types';


const Post: React.FC = () => {
    const category = useRouteLoaderData<CategoryRouteResponse>("category");
    const postData = useRouteLoaderData<PostRouteResponse>("post");

    if (!category || !postData) {
        return (<></>);
    }

    const { categoryId = '-1', postId = '-1' } = useParams();
    const navigate = useNavigate();

    const closeModalHandler = () => {
        navigate(`/category/${categoryId}`);
    };

    return (
        <PostRenderer
            onClose={closeModalHandler}
            previousPost={getPreviousPost(parseInt(postId), category.posts)}
            nextPost={getNextPost(parseInt(postId), category.posts)}
            visiblePost={postToVisiblePost(postData.post, postData.tagNames, postData.postImageUrl)}
        />
    );
};

Post.displayName = 'Post';

export default observer(Post);
