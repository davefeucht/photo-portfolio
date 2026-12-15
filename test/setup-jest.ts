import '@testing-library/jest-dom';

import { TextEncoder } from 'util';

global.TextEncoder = TextEncoder;

Object.defineProperty(window.screen, "orientation", {
    value: {
        type: "portrait-primary",
        addEventListener: () => {},
        removeEventListener: () => {}
    }
});
