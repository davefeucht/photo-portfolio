/** *****************
* Top level PhotoPortfolio component. Sets up the base site URL and 
* loads the title bar and list of categories.
****************** */

import './PhotoPortfolio.css';

import Menu from 'components/Menu/Menu';
import TitleBar from 'components/TitleBar/TitleBar';
import { observer } from 'mobx-react';
import * as React from 'react';
import { useContext, useEffect } from 'react';
import { Outlet } from 'react-router';
import { StoreContext } from 'utils/StoreContext';

const PhotoPortfolio: React.FC = () => {
    const store = useContext(StoreContext);

    if (!store) {
        return (<></>);
    }

    const setColumns = (width: number, height: number) => {
        if ((width < height)) {
            document.body.style.setProperty('--number-of-columns', '2');
        } else {
            document.body.style.setProperty('--number-of-columns', '5');
        }
    };

    const updateScreenSize = () => {
        store.setScreenInfo(window.innerWidth, window.innerHeight);
        setColumns(window.innerWidth, window.innerHeight);
    };

    useEffect(() => {
        store.getCategories();
        store.getPages();

        store.setScreenInfo(window.innerWidth, window.innerHeight);
        setColumns(store.screenInfo.width, store.screenInfo.height);
        window.addEventListener('resize', updateScreenSize);

        return () => {
            window.removeEventListener('resize', updateScreenSize);
        }
    }, []);

    return (
        <div className="app">
            <TitleBar />
            <div className="photo-portfolio">
                <Outlet />
            </div>
            <Menu stateStore={store} />
        </div>
    );
};

PhotoPortfolio.displayName = 'PhotoPortfolio';

export default observer(PhotoPortfolio);
