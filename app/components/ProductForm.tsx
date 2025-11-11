import {Link, useNavigate} from '@remix-run/react';
import {type MappedProductOptions} from '@shopify/hydrogen';
import type {
  Maybe,
  ProductOptionValueSwatch,
} from '@shopify/hydrogen/storefront-api-types';
import {AddToCartButton} from './AddToCartButton';
import {useAside} from './Aside';
import type {ProductFragment} from 'storefrontapi.generated';
import {useState, useEffect, SetStateAction} from 'react';

export function ProductForm({
  productOptions,
  selectedVariant,
  setSelectedImageIndex,
  product,
}: {
  productOptions: MappedProductOptions[];
  selectedVariant: ProductFragment['selectedOrFirstAvailableVariant'];
  setSelectedImageIndex: React.Dispatch<React.SetStateAction<number | null>>; 
  product?: any;
}) {
  const navigate = useNavigate();
  const {open} = useAside();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [selectedVariant]);

  return (
    <div className="product-form w-full">
      {productOptions.map((option) => {
        // If there is only a single value in the option values, don't display the option
        if (option.optionValues.length === 1) return null;

        return (
          <div className="product-options" key={option.name}>
            <h5 className="mb-2 uppercase">{option.name}</h5>
            <div className="product-options-grid">
              {option.optionValues.map((value) => {
                const {
                  name,
                  handle,
                  variantUriQuery,
                  selected,
                  available,
                  exists,
                  isDifferentProduct,
                  swatch,
                } = value;

                if (isDifferentProduct) {
                  // SEO
                  // When the variant is a combined listing child product
                  // that leads to a different url, we need to render it
                  // as an anchor tag
                  return (
                    <Link
                      className="product-options-item"
                      key={option.name + name}
                      prefetch="intent"
                      preventScrollReset
                      replace
                      onClick={()=>{setSelectedImageIndex(null)}}
                      to={`/products/${handle}?${variantUriQuery}`}
                      style={{
                        border:
                          option.name.toLowerCase() === 'color'
                            ? swatch?.color && name.length <= 10
                              ? (
                                swatch.color.toLowerCase() === '#fff' ||
                                swatch.color.toLowerCase() === '#ffffff' ||
                                swatch.color.toLowerCase() === 'white'
                              )
                                ? selected
                                  ? '2px solid #FFAB00'
                                  : '1px solid #C6C6C6'
                                : selected
                                  ? '2px solid #FFAB00'
                                  : 'none'
                              : selected
                                ? '2px solid #FFAB00'
                                : '1px solid #C6C6C6'
                            : selected
                            ? '1px solid black'
                            : '1px solid transparent',
                        borderRadius:
                          option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10
                            ? '50%'
                            : '4px',
                        opacity: available ? 1 : 0.3,
                        padding: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '0' : '8px 12px',
                        width: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '24px' : 'auto',
                        height: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '24px' : 'auto',
                        minWidth: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '24px' : 'auto',
                        minHeight: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '24px' : 'auto',
                        boxSizing: 'border-box',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: option.name.toLowerCase() === 'color' && (!swatch?.color || name.length > 10) ? '14px' : undefined,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {option.name.toLowerCase() === 'color' && (!swatch?.color || name.length > 10) ? (
                        name
                      ) : (
                        <ProductOptionSwatch swatch={swatch} name={name} />
                      )}
                    </Link>
                  );
                } else {
                  // SEO
                  // When the variant is an update to the search param,
                  // render it as a button with javascript navigating to
                  // the variant so that SEO bots do not index these as
                  // duplicated links
                  return (
                    <button
                      type="button"
                      className={`product-options-item ${selected && option.name.toLowerCase() !== 'color' ? '!bg-[#F4F4F4]' : ''} ${
                        exists && !selected ? ' link' : ''
                      }`}
                      key={option.name + name}
                      style={{
                        border:
                          option.name.toLowerCase() === 'color'
                            ? swatch?.color && name.length <= 10
                              ? (
                                swatch.color.toLowerCase() === '#fff' ||
                                swatch.color.toLowerCase() === '#ffffff' ||
                                swatch.color.toLowerCase() === 'white'
                              )
                                ? selected
                                  ? '2px solid #FFAB00'
                                  : '1px solid #C6C6C6'
                                : selected
                                  ? '2px solid #FFAB00'
                                  : 'none'
                              : selected
                                ? '2px solid #FFAB00'
                                : '1px solid #C6C6C6'
                            : selected
                              ? '2px solid #C6C6C6'
                              : '1px solid transparent',
                        borderRadius: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '50%' : '4px',
                        opacity: available ? 1 : 0.3,
                        padding: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '0' : '8px 12px',
                        width: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '24px' : 'auto',
                        height: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '24px' : 'auto',
                        minWidth: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '24px' : 'auto',
                        minHeight: option.name.toLowerCase() === 'color' && swatch?.color && name.length <= 10 ? '24px' : 'auto',
                        boxSizing: 'border-box',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: option.name.toLowerCase() === 'color' && (!swatch?.color || name.length > 10) ? '14px' : undefined,
                        whiteSpace: 'nowrap',
                      }}
                      disabled={!exists}
                      onClick={() => {
                        if (!selected) {
                          navigate(`?${variantUriQuery}`, {
                            replace: true,
                            preventScrollReset: true,
                          });
                        setSelectedImageIndex(null);
                        }
                      }}
                    >
                      {option.name.toLowerCase() === 'color' && (!swatch?.color || name.length > 10) ? (
                        name
                      ) : (
                        <ProductOptionSwatch swatch={swatch} name={name} />
                      )}
                    </button>
                  );
                }
              })}
            </div>
            <br />
          </div>
        );
      })}

      <div className="flex items-center gap-2 mt-4">
        {/* Quantity Selector */}
        <div
          className={`flex gap-4 border border-gray-400 py-2 px-2 ${!selectedVariant?.availableForSale ? 'opacity-50' : ''}`}
        >
          <button
            aria-label="Decrease quantity"
            disabled={quantity <= 1 || !selectedVariant?.availableForSale}
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className={`text-xl font-medium px-2 cursor-pointer ${!selectedVariant?.availableForSale ? '!cursor-not-allowed' : ''}`}
          >
            &#8722;
          </button>

          <span className="text-lg">{quantity}</span>

          <button
            aria-label="Increase quantity"
            disabled={!selectedVariant?.availableForSale}
            onClick={() => setQuantity((prev) => prev + 1)}
            className={`text-xl font-medium px-2 cursor-pointer ${!selectedVariant?.availableForSale ? '!cursor-not-allowed' : ''}`}
          >
            &#43;
          </button>
        </div>

        <AddToCartButton
          disabled={!selectedVariant || !selectedVariant.availableForSale}
          onClick={() => {
            open('cart');
          }}
          lines={
            selectedVariant
              ? [
                  {
                    merchandiseId: selectedVariant.id,
                    quantity: quantity,
                    selectedVariant,
                  },
                ]
              : []
          }
          product={product}
          selectedVariant={selectedVariant}
        >
          {selectedVariant?.availableForSale ? 'Add to cart' : 'Sold out'}
        </AddToCartButton>
      </div>
    </div>
  );
}

function ProductOptionSwatch({
  swatch,
  name,
}: {
  swatch?: Maybe<ProductOptionValueSwatch> | undefined;
  name: string;
}) {
  const image = swatch?.image?.previewImage?.url;
  const color = swatch?.color;

  if (!image && !color) return name;

  return (
    <div
      aria-label={name}
      className="product-option-label-swatch"
      style={{
        backgroundColor: color || 'transparent',
        borderRadius: '50%',
        width: '20px',
        height: '20px',
        minWidth: '20px',
        minHeight: '20px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
      }}
    >
      {!!image && <img src={image} alt={name} style={{width: '100%', height: '100%', borderRadius: '50%'}} />}
    </div>
  );
}
