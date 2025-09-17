import {Suspense, useState, useEffect} from 'react';
import {Await, Link, NavLink, useAsyncValue, useLocation} from '@remix-run/react';
import {
  type CartViewPayload,
  useAnalytics,
  useOptimisticCart,
} from '@shopify/hydrogen';
import type {HeaderQuery, CartApiQueryFragment} from 'storefrontapi.generated';
import {useAside} from '~/components/Aside';
import {Logo} from './global/logo';
import {Image} from '@shopify/hydrogen';
import {HEADER} from 'utils/data/header';
import IconSearch from './icons/IconSearch';
import IconBag from './icons/IconBag';
import {HeaderSearch} from './HeaderSearch';

interface HeaderProps {
  header: HeaderQuery;
  cart: Promise<CartApiQueryFragment | null>;
  isLoggedIn: Promise<boolean>;
  publicStoreDomain: string;
}

type Viewport = 'desktop' | 'mobile';

export function Header({
  header,
  isLoggedIn,
  cart,
  publicStoreDomain,
}: HeaderProps) {
  const {shop, menu} = header;
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [collections, setCollections] = useState<any[]>([]);
  const [isMobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const location = useLocation();
  const isProductPage = location.pathname.includes('/products/');
  const isHomePage = location.pathname === '/';

  // Fetch collections when component mounts
  useEffect(() => {
    async function fetchCollections() {
      try {
        const response = await fetch('/api/collections');
        const data = await response.json();
        setCollections(data.collections.edges);
      } catch (error) {
        console.error('Error fetching collections:', error);
      }
    }
    fetchCollections();
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <header className={`flex justify-between items-center px-4 lg:px-8 xl:px-16 py-2 bg-[#FDFAF7] relative z-10 min-h-[60px]`}>
        {/* Logo always left */}
        <div className="mr-4 lg:mr-12 xl:mr-20 flex-shrink-0">
          <Logo />
        </div>

       {/* Desktop Menu */}
        <div className="lg:flex items-center gap-3 xl:gap-10 hidden overflow-visible relative">
          {HEADER.Menus.map((menu, index) => (
            <div key={index} className="relative group">
              {menu.name === 'Collections' ? (
                <>
                  <Link to={menu.url} className="block py-2 relative">
                    <p className={isHomePage ? "text-black" : "text-black"}>{menu.name}</p>
                    <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#F5A759] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-in-out origin-left"></span>
                  </Link>
                  {/* Dropdown Menu */}
                  <div className="absolute top-full left-0 mt-0 w-[200px] bg-white rounded-md shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out transform translate-y-4 group-hover:translate-y-0 z-50">
                    <div className="py-4 px-4">
                      {menu.categories?.map((categoryUrl, catIndex) => {
                        const handle = categoryUrl.split('/').pop();
                        const displayName = handle?.charAt(0).toUpperCase() + handle?.slice(1);
                        return (
                          <Link
                            key={catIndex}
                            to={categoryUrl}
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black rounded transition-colors duration-150 capitalize"
                          >
                            {displayName}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : menu.name === 'Products' ? (
                <>
                  <Link to={menu.url} className="block py-2 relative">
                    <p className={isHomePage ? "text-black" : "text-black"}>{menu.name}</p>
                    <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#F5A759] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-in-out origin-left"></span>
                  </Link>
                  {/* Dropdown Menu */}
                  <div className="absolute top-full left-0 mt-0 w-[900px] bg-white rounded-md shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="py-6 px-4 grid grid-cols-4 gap-2">
                      {collections.map(({node}, index) => (
                        <Link
                          key={node.id}
                          to={`/collections/${node.handle}`}
                          className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black rounded transition-colors duration-150"
                        >
                          {node.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link to={menu.url} className="block py-2 relative">
                  <p className={isHomePage ? "text-black" : "text-black"}>{menu.name}</p>
                  <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#F5A759] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-in-out origin-left"></span>
                </Link>
              )}
            </div>
          ))}
        </div>

      {/* Header Search & CTAs */}
      <div className="flex items-center gap-2 lg:gap-4 flex-shrink-0">
        {/* Desktop Search - only show on lg+ screens */}
        <div className="hidden lg:block w-64 xl:w-80 flex-shrink-0">
          <HeaderSearch />
        </div>
        <HeaderCtas cart={cart} />
        <button onClick={toggleSidebar} className="lg:hidden flex-shrink-0">
          <h3 className="text-black text-xl">☰</h3>
        </button>
      </div>

      {/* Mobile Sidebar (from right) */}
      <div
        className={`fixed inset-y-0 right-0 w-64 bg-white z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-5">
          <div className="flex justify-between items-center mb-6">
            <div className="w-[80px]">
              <Logo />
            </div>
            <button onClick={toggleSidebar} className="mb-5">
              ✕
            </button>
          </div>
          <div className="flex flex-col space-y-4">
            {HEADER.Menus.map((menu, index) => {
              if (menu.name === 'Collections') {
                return (
                  <div key={index}>
                    <button
                      onClick={() => setMobileCategoriesOpen(!isMobileCategoriesOpen)}
                      className="flex items-center justify-between w-full text-left"
                    >
                      <p className='text-black'>{menu.name}</p>
                      <span className='text-black'>{isMobileCategoriesOpen ? '▲' : '▼'}</span>
                    </button>
                    {isMobileCategoriesOpen && (
                      <div className="pl-4 flex flex-col space-y-3 mt-4">
                        <Link
                          to="/collections"
                          onClick={toggleSidebar}
                        >
                          <p className='text-black'>All Collections</p>
                        </Link>
                        {menu.categories?.map((categoryUrl, catIndex) => {
                          const handle = categoryUrl.split('/').pop();
                          const displayName = handle?.charAt(0).toUpperCase() + handle?.slice(1);
                          return (
                            <Link
                              key={catIndex}
                              to={categoryUrl}
                              onClick={toggleSidebar}
                            >
                              <p className='text-black capitalize'>{displayName}</p>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link key={index} to={menu.url} onClick={toggleSidebar}>
                  <p className='text-black'>{menu.name}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/80 bg-opacity-50 z-40"
          onClick={toggleSidebar}
          onKeyDown={(e) => e.key === 'Escape' && toggleSidebar()}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
        ></div>
      )}
    </header>
  );
}

export function HeaderMenu({
  menu,
  primaryDomainUrl,
  viewport,
  publicStoreDomain,
}: {
  menu: HeaderProps['header']['menu'];
  primaryDomainUrl: HeaderProps['header']['shop']['primaryDomain']['url'];
  viewport: Viewport;
  publicStoreDomain: HeaderProps['publicStoreDomain'];
}) {
  const className = `header-menu-${viewport}`;
  const {close} = useAside();

  return (
    <nav className={className} role="navigation">
      {viewport === 'mobile' && (
        <NavLink
          end
          onClick={close}
          prefetch="intent"
          style={activeLinkStyle}
          to="/"
        >
          Home
        </NavLink>
      )}
      {(menu || FALLBACK_HEADER_MENU).items.map((item) => {
        if (!item.url) return null;

        // if the url is internal, we strip the domain
        const url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          item.url.includes(primaryDomainUrl)
            ? new URL(item.url).pathname
            : item.url;
        return (
          <NavLink
            className="header-menu-item"
            end
            key={item.id}
            onClick={close}
            prefetch="intent"
            style={activeLinkStyle}
            to={url}
          >
            {item.title}
          </NavLink>
        );
      })}
    </nav>
  );
}

function HeaderCtas({
  cart,
}: Pick<HeaderProps, 'cart'>) {
  return (
    <nav className="header-ctas flex items-center gap-4" role="navigation">
      {/* <HeaderMenuMobileToggle /> */}
      <CartToggle cart={cart} />
      {/* Mobile Search Toggle - hide search toggle on desktop since we have HeaderSearch */}
      <div className="lg:hidden">
        <SearchToggle />
      </div>
      {/* <NavLink
        prefetch="intent"
        to="/account"
        style={activeLinkStyle}
        className="underline hidden md:block"
      >
        <Suspense fallback="Sign in">
          <Await resolve={isLoggedIn} errorElement="Login">
            {(isLoggedIn) => (isLoggedIn ? 'Account' : 'Login')}
          </Await>
        </Suspense>
      </NavLink> */}
    </nav>
  );
}


function SearchToggle() {
  const {open} = useAside();
  return (
    <button className="reset cursor-pointer" onClick={() => open('search')}>
      {/* <Image src="/Images/Search.svg" alt="Cart Icon" width={20} height={20} /> */}
      <IconSearch />
    </button>
  );
}

function CartBadge({count}: {count: number | null}) {
  const {open} = useAside();
  const {publish, shop, cart, prevCart} = useAnalytics();

  return (
    <a
      href="/cart"
      className="relative md:mr-3"
      onClick={(e) => {
        e.preventDefault();
        open('cart');
        publish('cart_viewed', {
          cart,
          prevCart,
          shop,
          url: window.location.href || '',
        } as CartViewPayload);
      }}
    >
      {/* <Image src="/Images/Cart.svg" alt="Cart Icon" width={20} height={20} /> */}
      <IconBag />
      {' '}
      <div className="absolute -bottom-1 -right-[2px] text-[9px] bg-[#F5A759] text-black/80 rounded-full w-3 h-3 flex items-center justify-center">
        {count === null ? <span>&nbsp;</span> : count}
      </div>
    </a>
  );
}

function CartToggle({cart}: Pick<HeaderProps, 'cart'>) {
  return (
    <Suspense fallback={<CartBadge count={null} />}>
      <Await resolve={cart}>
        <CartBanner />
      </Await>
    </Suspense>
  );
}

function CartBanner() {
  const originalCart = useAsyncValue() as CartApiQueryFragment | null;
  const cart = useOptimisticCart(originalCart);
  return <CartBadge count={cart?.totalQuantity ?? 0} />;
}

const FALLBACK_HEADER_MENU = {
  id: 'gid://shopify/Menu/199655587896',
  items: [
    {
      id: 'gid://shopify/MenuItem/461609500728',
      resourceId: null,
      tags: [],
      title: 'Collections',
      type: 'HTTP',
      url: '/collections',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609533496',
      resourceId: null,
      tags: [],
      title: 'Blog',
      type: 'HTTP',
      url: '/blogs/journal',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609566264',
      resourceId: null,
      tags: [],
      title: 'Policies',
      type: 'HTTP',
      url: '/policies',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609599032',
      resourceId: 'gid://shopify/Page/92591030328',
      tags: [],
      title: 'About',
      type: 'PAGE',
      url: '/pages/about',
      items: [],
    },
  ],
};

function activeLinkStyle({
  isActive,
  isPending,
}: {
  isActive: boolean;
  isPending: boolean;
}) {
  return {
    fontWeight: isActive ? 'bold' : undefined,
    color: isPending ? 'grey' : 'black',
  };
}
  