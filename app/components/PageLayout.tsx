import {Await} from '@remix-run/react';
import {Suspense, useEffect, useId, useState} from 'react';
import type {CartApiQueryFragment, HeaderQuery} from 'storefrontapi.generated';
import {Aside} from '~/components/Aside';
import {Footer} from '~/components/Footer';
import {Header, HeaderMenu} from '~/components/Header';
import {CartMain} from '~/components/CartMain';
import {SearchFormPredictive} from '~/components/SearchFormPredictive';
import {SearchResultsPredictive} from '~/components/SearchResultsPredictive';
import {TopHeader} from './TopHeader';
import {ScrollProvider} from '~/context/ScrollContext';
import {Image} from '@shopify/hydrogen';
import {DiscountCode} from '~/components/DiscountCode';
import { PurchaseNotification } from './PurchaseNotification';
import { TopBar } from './TopBar';
import { MorganResellerPopup } from './MorganResellerPopup';

interface PageLayoutProps {
  cart: Promise<CartApiQueryFragment | null>;
  header: HeaderQuery;
  isLoggedIn: Promise<boolean>;
  publicStoreDomain: string;
  children?: React.ReactNode;
}



export function PageLayout({
  cart,
  children = null,
  header,
  isLoggedIn,
  publicStoreDomain,
}: PageLayoutProps) {
  const [showMorganPopup, setShowMorganPopup] = useState(false);
  const [showDiscountPopup, setShowDiscountPopup] = useState(false);

  // Show MorganResellerPopup after 10s every visit
  useEffect(() => {
    const morganTimer = setTimeout(() => {
      setShowMorganPopup(true);
    }, 10000);
    return () => clearTimeout(morganTimer);
  }, []);

  // Handler for closing MorganResellerPopup
  const handleMorganClose = () => {
    setShowMorganPopup(false);
    // Only show DiscountCode if not seen before, after 10s
    if (typeof window !== 'undefined') {
      const hasSeenDiscount = localStorage.getItem('hasSeenDiscountModal');
      if (!hasSeenDiscount) {
        setTimeout(() => {
          setShowDiscountPopup(true);
        }, 10000);
      }
    }
  };

  // Handler for closing DiscountCode
  const handleDiscountClose = () => {
    setShowDiscountPopup(false);
    // Set localStorage flag so it won't show again
    if (typeof window !== 'undefined') {
      localStorage.setItem('hasSeenDiscountModal', 'true');
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const nonce = (window as any).__nonce;
      
      const script1 = document.createElement('script');
      script1.src = 'https://www.googletagmanager.com/gtag/js?id=G-RNBRNXSL70';
      script1.async = true;
      if (nonce) script1.nonce = nonce;
      document.head.appendChild(script1);

      const script2 = document.createElement('script');
      script2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-RNBRNXSL70');
        gtag('config', 'AW-17420998179');
      `;
      if (nonce) script2.nonce = nonce;
      document.head.appendChild(script2);
    }
  }, []);
  return (
    <Aside.Provider>
      {/* <PurchaseNotification /> */}
      <MorganResellerPopup visible={showMorganPopup} onClose={handleMorganClose} />
      <DiscountCode visible={showDiscountPopup} onClose={handleDiscountClose} />
      <CartAside cart={cart} />
      <SearchAside />
      <MobileMenuAside header={header} publicStoreDomain={publicStoreDomain} />
      <TopHeader />
      {header && (
        <>
          <Header
            header={header}
            cart={cart}
            isLoggedIn={isLoggedIn}
            publicStoreDomain={publicStoreDomain}
          />
          <TopBar />
        </>
      )}
      <ScrollProvider>{children}</ScrollProvider>
      <Footer />
    </Aside.Provider>
  );
}

function CartAside({cart}: {cart: PageLayoutProps['cart']}) {
  return (
    <Aside type="cart" heading="CART">
      <Suspense fallback={<p>Loading cart ...</p>}>
        <Await resolve={cart}>
          {(cart) => {
            return <CartMain cart={cart} layout="aside" />;
          }}
        </Await>
      </Suspense>
    </Aside>
  );
}

function SearchAside() {
  const queriesDatalistId = useId();
  return (
    <Aside type="search" heading="SEARCH">
      <div className="predictive-search">
        <div className="p-4">
          <SearchFormPredictive>
            {({fetchResults, goToSearch, inputRef}) => (
              <>
                <div className="relative w-full">
                  <input
                    name="q"
                    onChange={fetchResults}
                    onFocus={fetchResults}
                    placeholder="Search products..."
                    ref={inputRef}
                    type="search"
                    list={queriesDatalistId}
                    className="rounded-md border-2 border-gray-300 pl-3 pr-12 py-3 w-full outline-none focus:ring-2 focus:ring-[#F5A759] focus:border-[#F5A759] text-base bg-white"
                    autoFocus
                  />
                  <button onClick={goToSearch} className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1">
                    <Image
                      src="/Images/Search.png"
                      alt="Search Icon"
                      width={18}
                      height={18}
                    />
                  </button>
                </div>
              </>
            )}
          </SearchFormPredictive>

          <SearchResultsPredictive>
            {({items, total, term, state, closeSearch}) => {
              const {articles, collections, pages, products, queries} = items;

              if (state === 'loading' && term.current) {
                return <div className="p-4 text-center">Loading...</div>;
              }

              if (!total) {
                return <SearchResultsPredictive.Empty term={term} />;
              }

              return (
                <>
                  <SearchResultsPredictive.Queries
                    queries={queries}
                    queriesDatalistId={queriesDatalistId}
                  />
                  <SearchResultsPredictive.Products
                    products={products}
                    closeSearch={closeSearch}
                    term={term}
                  />
                  <SearchResultsPredictive.Collections
                    collections={collections}
                    closeSearch={closeSearch}
                    term={term}
                  />
                  <SearchResultsPredictive.Pages
                    pages={pages}
                    closeSearch={closeSearch}
                    term={term}
                  />
                  <SearchResultsPredictive.Articles
                    articles={articles}
                    closeSearch={closeSearch}
                    term={term}
                  />
                </>
              );
            }}
          </SearchResultsPredictive>
        </div>
      </div>
    </Aside>
  );
}

function MobileMenuAside({
  header,
  publicStoreDomain,
}: {
  header: PageLayoutProps['header'];
  publicStoreDomain: PageLayoutProps['publicStoreDomain'];
}) {
  return (
    header.menu &&
    header.shop.primaryDomain?.url && (
      <Aside type="mobile" heading="MENU">
        <HeaderMenu
          menu={header.menu}
          viewport="mobile"
          primaryDomainUrl={header.shop.primaryDomain.url}
          publicStoreDomain={publicStoreDomain}
        />
      </Aside>
    )
  );
}
 
