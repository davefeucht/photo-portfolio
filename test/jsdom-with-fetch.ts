import JSDOMEnvironment from 'jest-environment-jsdom';

export default class JSDomWithFetch extends JSDOMEnvironment {
    constructor(...args: ConstructorParameters<typeof JSDOMEnvironment>) {
        super(...args);

        this.global.fetch = fetch;
        this.global.Headers = Headers;
        this.global.Request = Request;
        this.global.Response = Response;
        this.global.AbortController = AbortController;
        this.global.AbortSignal = AbortSignal;
    }
}