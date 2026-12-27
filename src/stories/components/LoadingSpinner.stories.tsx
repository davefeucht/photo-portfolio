import type { Meta, StoryObj } from '@storybook/react-webpack5';
import * as React from 'react';

import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
    title: 'Components/LoadingSpinner',
    component: LoadingSpinner,
    parameters: {
        // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
        layout: 'centered'
    },
    // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
    tags: ['autodocs'],
    // More on argTypes: https://storybook.js.org/docs/api/argtypes
    argTypes: {}
} satisfies Meta<typeof LoadingSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

const Wrapper: React.FC = () => {
    return (
        <div style={{ backgroundColor: "#000999", width: '100vw', height: '100vh' }}>
            <LoadingSpinner />
        </div>
    );
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
    args: {}
};

export const WithBackground: Story = {
    args: {},
    render: () => <Wrapper />
};
