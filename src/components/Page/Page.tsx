/** ***************
* Page component implements displaying a page in the application
**************** */

import './Page.css';

import PageRenderer from 'components/Page/PageRenderer';
import { observer } from 'mobx-react';
import * as React from 'react';
import { useRouteLoaderData } from 'react-router';
import { Page } from 'utils/types';

const Page: React.FC = () => {
    const page = useRouteLoaderData<Page>("page");

    if (!page) {
        return (<></>);
    }

    return (
        <PageRenderer
            title={page.title?.rendered}
            content={page.content?.rendered}
        />
    );
};

Page.displayName = 'Page';

export default observer(Page);
