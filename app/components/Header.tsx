import {Suspense, useState, useEffect, useRef} from 'react';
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
  const [isMobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [categoryCollections, setCategoryCollections] = useState<{[key: string]: any[]}>({
    furniture: [],
    fitness: [],
    pets: []
  });
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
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
        
        // Group collections by category
        const grouped = {
          furniture: [],
          fitness: [],
          pets: []
        };
        
        data.collections.edges.forEach(({node}: any) => {
          const handle = node.handle.toLowerCase();
          const title = node.title.toLowerCase();
          
          // Check for category metafield first (most reliable)
          const categoryMetafield = node.metafields?.find((mf: any) => 
            mf && (mf.key === 'category' || mf.key === 'collection_category')
          );
          
          if (categoryMetafield) {
            const category = categoryMetafield.value.toLowerCase();
            if (category === 'furniture' && grouped.furniture.length < 10) {
              grouped.furniture.push(node);
            } else if ((category === 'fitness' || category === 'gym') && grouped.fitness.length < 10) {
              grouped.fitness.push(node);
            } else if ((category === 'pets' || category === 'pet') && grouped.pets.length < 10) {
              grouped.pets.push(node);
            }
          } else {
            // Fallback to improved keyword matching (exclude fitness equipment from furniture)
            const isFitnessEquipment = handle.includes('bench') || handle.includes('rack') || handle.includes('weight') || 
                                     handle.includes('dumbbell') || handle.includes('barbell') || handle.includes('kettlebell');
            
            if (handle.includes('furniture') || 
                (handle.includes('chair') && !isFitnessEquipment) || 
                (handle.includes('table') && !isFitnessEquipment) || 
                handle.includes('desk') || handle.includes('sofa') || handle.includes('bed')) {
              if (grouped.furniture.length < 10) {
                grouped.furniture.push(node);
              }
            } else if (handle.includes('fitness') || handle.includes('gym') || handle.includes('boxing') || 
                      handle.includes('exercise') || handle.includes('workout') || isFitnessEquipment ||
                      title.includes('fitness') || title.includes('gym') || title.includes('boxing')) {
              if (grouped.fitness.length < 10) {
                grouped.fitness.push(node);
              }
            } else if (handle.includes('pet') || handle.includes('dog') || handle.includes('cat') || 
                      handle.includes('animal') || title.includes('pet') || title.includes('dog') || title.includes('cat')) {
              if (grouped.pets.length < 10) {
                grouped.pets.push(node);
              }
            }
          }
        });
        
        setCategoryCollections(grouped);
      } catch (error) {
        console.error('Error fetching collections:', error);
      }
    }
    fetchCollections();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setActiveDropdown(null);
    };
    
    if (activeDropdown) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [activeDropdown]);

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
          {HEADER.Menus.map((menu, index) => {
            const categoryKey = menu.name.toLowerCase() as 'furniture' | 'fitness' | 'pets';
            const isCategory = ['furniture', 'fitness', 'pets'].includes(categoryKey);
            
            return (
              <div key={index} className="relative">
                {isCategory ? (
                  <div
                    className="relative"
                    onMouseEnter={() => {
                      if (hoverTimeoutRef.current) {
                        clearTimeout(hoverTimeoutRef.current);
                      }
                      setActiveDropdown(categoryKey);
                    }}
                    onMouseLeave={() => {
                      hoverTimeoutRef.current = setTimeout(() => {
                        setActiveDropdown(null);
                      }, 300);
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Link to={menu.url} className="block py-2 relative group">
                      <p className="text-black">{menu.name}</p>
                      <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#F5A759] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-in-out origin-left"></span>
                    </Link>
                  </div>
                ) : (
                  <Link to={menu.url} className="block py-2 relative group">
                    <p className="text-black">{menu.name}</p>
                    <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#F5A759] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-in-out origin-left"></span>
                  </Link>
                )}
              </div>
            );
          })}
        </div>

      {/* Header Search & CTAs - Fixed mobile alignment */}
      <div className="flex items-center gap-2 lg:gap-4 flex-shrink-0">
        {/* Desktop Search - only show on lg+ screens */}
        <div className="hidden lg:block w-64 xl:w-80 flex-shrink-0">
          <HeaderSearch />
        </div>
        <div className="flex items-center">
          <HeaderCtas cart={cart} />
        </div>
        <button 
          onClick={toggleSidebar} 
          className="lg:hidden flex-shrink-0 flex items-center justify-center w-8 h-8"
        >
          <h3 className="text-black text-xl leading-none">☰</h3>
        </button>
      </div>

      {/* Enhanced Mobile Sidebar */}
      <div
        className={`fixed inset-y-0 right-0 w-80 bg-gradient-to-b from-white to-gray-50 z-50 transform transition-all duration-500 ease-in-out overflow-y-auto shadow-2xl ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="bg-white border-b border-gray-100 p-6">
          <div className="flex justify-between items-center">
            <div className="w-20 transform transition-transform duration-300 hover:scale-105">
              <Logo />
            </div>
            <button 
              onClick={toggleSidebar} 
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
            >
              <span className="text-gray-600 text-lg">✕</span>
            </button>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="p-6">
          <nav className="space-y-2">
            {HEADER.Menus.map((menu, index) => {
              if (menu.name === 'Categories') {
                return (
                  <div key={index} className="border-b border-gray-100 pb-2">
                    <button
                      onClick={() => setMobileCategoriesOpen(!isMobileCategoriesOpen)}
                      className="flex items-center justify-between w-full text-left p-3 rounded-lg hover:bg-white transition-all duration-200 group"
                    >
                      <span className='text-gray-800 font-medium group-hover:text-[#F5A759] transition-colors duration-200'>{menu.name}</span>
                      <span className={`text-gray-600 transition-transform duration-300 ${isMobileCategoriesOpen ? 'rotate-180' : ''}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isMobileCategoriesOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="pl-6 py-2 space-y-1">
                        {menu.categories?.map((categoryUrl, catIndex) => {
                          const handle = categoryUrl.split('/').pop();
                          const displayName = handle?.charAt(0).toUpperCase() + handle?.slice(1);
                          return (
                            <Link
                              key={catIndex}
                              to={categoryUrl}
                              onClick={toggleSidebar}
                              className="block p-2 text-gray-600 hover:text-[#F5A759] hover:bg-white rounded transition-all duration-200 capitalize transform hover:translate-x-1"
                            >
                              <span className="text-sm">→ {displayName}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }
              
              if (menu.name === 'Products') {
                return (
                  <div key={index} className="border-b border-gray-100 pb-2">
                    <button
                      onClick={() => setMobileProductsOpen(!isMobileProductsOpen)}
                      className="flex items-center justify-between w-full text-left p-3 rounded-lg hover:bg-white transition-all duration-200 group"
                    >
                      <span className='text-gray-800 font-medium group-hover:text-[#F5A759] transition-colors duration-200'>{menu.name}</span>
                      <span className={`text-gray-600 transition-transform duration-300 ${isMobileProductsOpen ? 'rotate-180' : ''}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isMobileProductsOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="pl-6 py-2 space-y-1 max-h-80 overflow-y-auto">
                        {collections.map(({node}, index) => (
                          <Link
                            key={node.id}
                            to={`/collections/${node.handle}`}
                            onClick={toggleSidebar}
                            className="block p-2 text-gray-600 hover:text-[#F5A759] hover:bg-white rounded transition-all duration-200 transform hover:translate-x-1"
                          >
                            <span className="text-sm">→ {node.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              
              return (
                <Link 
                  key={index} 
                  to={menu.url} 
                  onClick={toggleSidebar}
                  className="block p-3 text-gray-800 font-medium hover:text-[#F5A759] hover:bg-white rounded-lg transition-all duration-200 transform hover:translate-x-1 border-b border-gray-100"
                >
                  {menu.name}
                </Link>
              );
            })}
          </nav>

         
        </div>
      </div>

      {/* Enhanced Overlay */}
      {isSidebarOpen && (
        <div
          className={`fixed inset-0 bg-black transition-opacity duration-500 ease-in-out z-40 ${
            isSidebarOpen ? 'bg-opacity-60' : 'bg-opacity-0'
          }`}
          onClick={toggleSidebar}
          onKeyDown={(e) => e.key === 'Escape' && toggleSidebar()}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
        ></div>
      )}

      {/* Full-Width Category Dropdown */}
      {activeDropdown && (
        <div
          className={`absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 z-40 transform transition-all duration-300 ease-in-out ${
            activeDropdown ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
          onMouseEnter={() => {
            if (hoverTimeoutRef.current) {
              clearTimeout(hoverTimeoutRef.current);
            }
          }}
          onMouseLeave={() => {
            hoverTimeoutRef.current = setTimeout(() => {
              setActiveDropdown(null);
            }, 300);
          }}
        >
          <div className="max-w-7xl mx-auto px-4 lg:px-8 xl:px-16 py-8">
            
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {categoryCollections[activeDropdown]?.map((collection, index) => (
                <Link
                  key={collection.id}
                  to={`/collections/${collection.handle}`}
                  className="group block p-4 rounded-lg hover:bg-gray-50 transition-all duration-200 border border-transparent hover:border-gray-200"
                >
                  {collection.image && (
                    <div className="aspect-square mb-3 overflow-hidden rounded-lg bg-gray-100">
                      <Image
                        src={collection.image.url}
                        alt={collection.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        width={200}
                        height={200}
                      />
                    </div>
                  )}
                  <h4 className="font-semibold text-[#133240] group-hover:text-[#F5A759] transition-colors duration-200 mb-1">
                    {collection.title}
                  </h4>
                  {collection.description && (
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {collection.description}
                    </p>
                  )}
                </Link>
              ))}
            </div>
            
            {categoryCollections[activeDropdown]?.length === 0 && (
              <div className="text-center py-12">
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <p className="text-gray-500 font-medium">No collections available</p>
                  <p className="text-sm text-gray-400">Check back soon for new {activeDropdown} collections</p>
                </div>
              </div>
            )}
            
            <div className="mt-8 text-center">
              <Link
                to={`/categories/${activeDropdown}`}
                className="inline-flex items-center px-6 py-3 bg-[#F5A759] text-white rounded-lg duration-200 font-medium"
              >
                View All {activeDropdown.charAt(0).toUpperCase() + activeDropdown.slice(1)} Products
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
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
    <nav className="header-ctas flex items-center gap-3" role="navigation">
      <CartToggle cart={cart} />
      {/* Mobile Search Toggle - centered properly */}
      <div className="lg:hidden flex items-center justify-center">
        <SearchToggle />
      </div>
    </nav>
  );
}

function SearchToggle() {
  const {open} = useAside();
  return (
    <button className="reset cursor-pointer flex items-center justify-center w-8 h-8" onClick={() => open('search')}>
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
      className="relative flex items-center justify-center w-8 h-8"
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
      <IconBag />
      <div className="absolute bottom-1 -right-[0px] text-[9px] bg-[#F5A759] text-black/80 rounded-full w-3 h-3 flex items-center justify-center">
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
