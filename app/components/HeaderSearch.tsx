import React, {useState, useRef, useEffect} from 'react';
import {Link} from '@remix-run/react';
import {Image, Money} from '@shopify/hydrogen';
import {SearchFormPredictive} from './SearchFormPredictive';
import {SearchResultsPredictive} from './SearchResultsPredictive';
import {useAside} from './Aside';
import IconSearch from './icons/IconSearch';

interface HeaderSearchProps {
  className?: string;
}

export function HeaderSearch({className = ''}: HeaderSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // Check if we're in a mobile aside context
  let asideContext;
  try {
    asideContext = useAside();
  } catch {
    // Not in aside context
    asideContext = null;
  }
  const isMobileSearch = asideContext?.type === 'search';

  // Close search when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSelectedIndex(-1);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (!isOpen) return;

      const resultItems = resultsRef.current?.querySelectorAll('[data-search-result]');
      const maxIndex = resultItems ? resultItems.length - 1 : -1;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setSelectedIndex(prev => Math.min(prev + 1, maxIndex));
          break;
        case 'ArrowUp':
          event.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, -1));
          break;
        case 'Enter':
          event.preventDefault();
          if (selectedIndex >= 0 && resultItems) {
            const selectedItem = resultItems[selectedIndex] as HTMLElement;
            const link = selectedItem.querySelector('a');
            if (link) {
              link.click();
              setIsOpen(false);
              setSelectedIndex(-1);
            }
          }
          break;
        case 'Escape':
          setIsOpen(false);
          setSelectedIndex(-1);
          inputRef.current?.blur();
          break;
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex]);

  // Scroll selected item into view
  useEffect(() => {
    if (selectedIndex >= 0 && resultsRef.current) {
      const resultItems = resultsRef.current.querySelectorAll('[data-search-result]');
      if (resultItems[selectedIndex]) {
        resultItems[selectedIndex].scrollIntoView({
          block: 'nearest',
          behavior: 'smooth'
        });
      }
    }
  }, [selectedIndex]);

  const handleInputChange = (value: string) => {
    setSearchTerm(value);
    setIsOpen(value.trim().length > 0);
    setSelectedIndex(-1);
  };

  const handleInputFocus = () => {
    if (searchTerm.trim().length > 0 || isMobileSearch) {
      setIsOpen(true);
    }
  };

  // Auto-focus input when mobile search aside opens
  useEffect(() => {
    if (isMobileSearch && inputRef.current) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isMobileSearch]);

  const closeSearch = () => {
    setIsOpen(false);
    setSearchTerm('');
    setSelectedIndex(-1);
    inputRef.current?.blur();
    // If we're in mobile search, also close the aside
    if (isMobileSearch && asideContext) {
      asideContext.close();
    }
  };

  return (
    <div ref={searchRef} className={`relative z-[9999] ${className}`}>
      <SearchFormPredictive>
        {({fetchResults, inputRef: formInputRef}) => {
          // Sync refs - using a separate component to avoid hooks-in-callback issue
          const SyncedSearchInput = () => {
            useEffect(() => {
              if (formInputRef.current && inputRef.current !== formInputRef.current) {
                (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = formInputRef.current;
              }
            }, [formInputRef]);

            return null;
          };

          return (
            <>
              <SyncedSearchInput />
              {/* Search Input */}
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <IconSearch />
                </div>
                <input
                  ref={formInputRef}
                  type="search"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => {
                    handleInputChange(e.target.value);
                    fetchResults(e);
                  }}
                  onFocus={handleInputFocus}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F5A759] focus:border-transparent"
                  aria-label="Search products"
                  aria-expanded={isOpen}
                  aria-haspopup="listbox"
                  aria-controls="search-results"
                  role="combobox"
                  aria-autocomplete="list"
                />
              </div>

              {/* Search Results Dropdown */}
              {isOpen && (
                <div 
                  ref={resultsRef}
                  id="search-results"
                  className={`absolute top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] max-h-96 overflow-y-auto ${
                    isMobileSearch 
                      ? 'left-0 right-0 w-full' 
                      : 'right-0 w-80 lg:w-96'
                  }`}
                  role="listbox"
                >
                  <SearchResultsPredictive>
                    {({items, total, state}) => {
                      if (state === 'loading') {
                        return (
                          <div className="p-4 text-center text-gray-500">
                            Searching...
                          </div>
                        );
                      }

                      if (total === 0 && searchTerm.trim()) {
                        return (
                          <div className="p-4 text-center text-gray-500">
                            No results found for &ldquo;{searchTerm}&rdquo;
                          </div>
                        );
                      }

                      let resultIndex = 0;

                      return (
                        <div className="py-2">
                          {/* Products */}
                          {items.products.length > 0 && (
                            <div className="mb-4">
                              <h3 className="px-4 py-2 text-sm font-semibold text-gray-700 border-b">
                                Products
                              </h3>
                              {items.products.slice(0, 4).map((product) => {
                                const currentIndex = resultIndex++;
                                const isSelected = selectedIndex === currentIndex;
                                const image = product?.selectedOrFirstAvailableVariant?.image;
                                const price = product?.selectedOrFirstAvailableVariant?.price;
                                
                                return (
                                  <div
                                    key={product.id}
                                    data-search-result
                                    className={`${isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                                  >
                                    <Link
                                      to={`/products/${product.handle}`}
                                      onClick={closeSearch}
                                      className="flex items-center px-4 py-3 text-sm"
                                    >
                                      {image && (
                                        <Image
                                          src={image.url}
                                          alt={image.altText ?? ''}
                                          width={40}
                                          height={40}
                                          className="mr-3 rounded object-cover"
                                        />
                                      )}
                                      <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900 truncate">
                                          {product.title}
                                        </p>
                                        {price && (
                                          <p className="text-[#F5A759] font-semibold">
                                            <Money data={price} />
                                          </p>
                                        )}
                                      </div>
                                    </Link>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Collections */}
                          {items.collections.length > 0 && (
                            <div className="mb-4">
                              <h3 className="px-4 py-2 text-sm font-semibold text-gray-700 border-b">
                                Collections
                              </h3>
                              {items.collections.slice(0, 3).map((collection) => {
                                const currentIndex = resultIndex++;
                                const isSelected = selectedIndex === currentIndex;
                                
                                return (
                                  <div
                                    key={collection.id}
                                    data-search-result
                                    className={`${isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                                  >
                                    <Link
                                      to={`/collections/${collection.handle}`}
                                      onClick={closeSearch}
                                      className="flex items-center px-4 py-3 text-sm"
                                    >
                                      {collection.image && (
                                        <Image
                                          src={collection.image.url}
                                          alt={collection.image.altText ?? ''}
                                          width={40}
                                          height={40}
                                          className="mr-3 rounded object-cover"
                                        />
                                      )}
                                      <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900 truncate">
                                          {collection.title}
                                        </p>
                                        <p className="text-gray-500 text-xs">Collection</p>
                                      </div>
                                    </Link>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Articles */}
                          {items.articles.length > 0 && (
                            <div className="mb-4">
                              <h3 className="px-4 py-2 text-sm font-semibold text-gray-700 border-b">
                                Articles
                              </h3>
                              {items.articles.slice(0, 2).map((article) => {
                                const currentIndex = resultIndex++;
                                const isSelected = selectedIndex === currentIndex;
                                
                                return (
                                  <div
                                    key={article.id}
                                    data-search-result
                                    className={`${isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                                  >
                                    <Link
                                      to={`/blogs/${article.blog.handle}/${article.handle}`}
                                      onClick={closeSearch}
                                      className="flex items-center px-4 py-3 text-sm"
                                    >
                                      {article.image && (
                                        <Image
                                          src={article.image.url}
                                          alt={article.image.altText ?? ''}
                                          width={40}
                                          height={40}
                                          className="mr-3 rounded object-cover"
                                        />
                                      )}
                                      <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900 truncate">
                                          {article.title}
                                        </p>
                                        <p className="text-gray-500 text-xs">Article</p>
                                      </div>
                                    </Link>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                        </div>
                      );
                    }}
                  </SearchResultsPredictive>
                </div>
              )}
            </>
          );
        }}
      </SearchFormPredictive>
    </div>
  );
}