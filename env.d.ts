/// <reference types="vite/client" />
/// <reference types="@shopify/remix-oxygen" />
/// <reference types="@shopify/oxygen-workers-types" />

// Enhance TypeScript's built-in typings.
import '@total-typescript/ts-reset';

import type {
  HydrogenContext,
  HydrogenSessionData,
  HydrogenEnv,
} from '@shopify/hydrogen';
import type {createAppLoadContext} from '~/lib/context';

declare global {
  /**
   * A global `process` object is only available during build to access NODE_ENV.
   */
  const process: {env: {
    NODE_ENV: 'production' | 'development';
    KLAVIYO_PRIVATE_KEY?: string;
    KLAVIYO_LIST_ID?: string;
  }};

  interface Env extends HydrogenEnv {
    // Klaviyo environment variables
    KLAVIYO_PRIVATE_KEY: string;
    KLAVIYO_LIST_ID?: string;
    // Google Places API
    GOOGLE_PLACES_API_KEY?: string
    GOOGLE_PLACE_ID?: string
  }
}

declare module '@shopify/remix-oxygen' {
  interface AppLoadContext
    extends Awaited<ReturnType<typeof createAppLoadContext>> {
    // to change context type, change the return of createAppLoadContext() instead
  }

  interface SessionData extends HydrogenSessionData {
    // declare local additions to the Remix session data here
  }
}

