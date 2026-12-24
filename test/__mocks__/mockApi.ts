import { FetchMock } from 'fetch-mock';

import { posts } from '../data/testData';

export const mockAPI = (fetchMockInstance: FetchMock) => {
    fetchMockInstance.mockGlobal()
        .get("https://example.com/api/posts/1", posts[0], { name: 'get-post-1' })
}