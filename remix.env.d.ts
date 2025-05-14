/// <reference types="@remix-run/dev" />
/// <reference types="@remix-run/cloudflare" />
/// <reference types="@remix-run/cloudflare/dist/globals" />

declare module '@remix-run/cloudflare' {
  export interface AppLoadContext {
    env: {
      KLAVIYO_PRIVATE_KEY: string;
      KLAVIYO_LIST_ID?: string;
      // ...other env vars...
    };
  }
}