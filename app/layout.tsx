import {useNonce, Analytics, Script} from '@shopify/hydrogen';
import {
  Links,
  Meta,
  Scripts,
  useRouteLoaderData,
  ScrollRestoration,
  Outlet,
} from '@remix-run/react';
import resetStyles from '~/styles/reset.css?url';
import appStyles from '~/styles/app.css?url';
import tailwindCss from './styles/tailwind.css?url';
import collectionContentStyles from '~/styles/collection-content.css?url';
import {PageLayout} from '~/components/PageLayout';
import {RootLoader} from './root';
import { MetaPixel } from './components/MetaPixel';

export default function Layout() {
  const nonce = useNonce();
  const data = useRouteLoaderData<RootLoader>('root');

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="stylesheet" href={tailwindCss}></link>
        <link rel="stylesheet" href={resetStyles}></link>
        <link rel="stylesheet" href={appStyles}></link>
        <link rel="stylesheet" href={collectionContentStyles}></link>
        <Meta />
        <Links />
      </head>
      <body>
        <MetaPixel />
        {data ? (
          <Analytics.Provider
            cart={data.cart}
            shop={data.shop}
            consent={data.consent}
          >
            <PageLayout {...data}>
              <Outlet />
            </PageLayout>
          </Analytics.Provider>
        ) : (
          <Outlet />
        )}
        <ScrollRestoration nonce={nonce} />
        <Script src="https://config.gorgias.chat/bundle-loader/01JYXBG6WX1VYE19G9C3WC4EM3" />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}
