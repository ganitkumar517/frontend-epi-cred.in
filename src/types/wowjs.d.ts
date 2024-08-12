declare module 'wowjs' {
    export class WOW {
        constructor(options?: WOW.WOWOptions);
        init(): void;
    }

    namespace WOW {
        interface WOWOptions {
            boxClass?: string;
            animateClass?: string;
            offset?: number;
            mobile?: boolean;
            live?: boolean;
        }
    }
}
