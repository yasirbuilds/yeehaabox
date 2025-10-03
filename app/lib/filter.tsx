import type {Location} from '@remix-run/react';
import type {
  Filter,
  ProductCollectionSortKeys,
  ProductFilter,
} from '@shopify/hydrogen/storefront-api-types';

import {
  PrefetchPageLinks,
  useLocation,
  useNavigate,
  useSearchParams,
} from '@remix-run/react';
import {useCallback, useEffect, useMemo, useState} from 'react';

import {useOptimisticNavigationData} from '~/hooks/useOptimisticNavigationData';
import {cn} from './utils';
import {Checkbox} from '~/components/ui/Checkbox';
import {Label} from '~/components/ui/Label';

export function DefaultFilter(props: {
  appliedFilters: AppliedFilter[];
  option: Filter['values'][0];
}) {
  const {appliedFilters, option} = props;
  const [params] = useSearchParams();
  const [prefetchPage, setPrefetchPage] = useState<null | string>(null);
  const location = useLocation();
  const addFilterLink = getFilterLink(option.input as string, params, location);
  const appliedFilter = getAppliedFilter(option, appliedFilters);

  const removeFilterLink = useMemo(() => {
    if (!appliedFilter) {
      return location.pathname;
    }
    return getAppliedFilterLink(appliedFilter, params, location);
  }, [appliedFilter, params, location]);

  // Prefetch the page that will be navigated to when the user hovers or touches the filter
  const handleSetPrefetch = useCallback(() => {
    if (appliedFilter) {
      setPrefetchPage(removeFilterLink);
      return;
    }

    setPrefetchPage(addFilterLink);
  }, [removeFilterLink, addFilterLink, appliedFilter]);

  return (
    <div onMouseEnter={handleSetPrefetch} onTouchStart={handleSetPrefetch}>
      <FilterCheckbox
        addFilterLink={addFilterLink}
        filterIsApplied={Boolean(appliedFilter)}
        option={option}
        removeFilterLink={removeFilterLink}
      />
      {prefetchPage && <PrefetchPageLinks page={prefetchPage} />}
    </div>
  );
}

function FilterCheckbox({
  addFilterLink,
  filterIsApplied,
  option,
  removeFilterLink,
}: {
  addFilterLink: string;
  filterIsApplied: boolean;
  option: Filter['values'][0];
  removeFilterLink: string;
}) {
  const navigate = useNavigate();
  const optionId = option.id;
  const {optimisticData, pending} = useOptimisticNavigationData<{
    isFilterChecked: boolean;
  }>(optionId);
  const {optimisticData: clearFilters} =
    useOptimisticNavigationData<boolean>('clear-all-filters');

  let optionLabel = option.label;

  // Use optimistic checked state while the navigation is pending
  const isChecked = optimisticData 
    ? optimisticData.isFilterChecked 
    : clearFilters 
      ? false 
      : filterIsApplied;

  const handleToggleFilter = useCallback(() => {
    const optimisticChecked = !isChecked;
    const navigateTo = optimisticChecked ? addFilterLink : removeFilterLink;

    navigate(navigateTo, {
      preventScrollReset: true,
      replace: true,
      state: {
        optimisticData: {
          isFilterChecked: optimisticChecked,
        },
        optimisticId: optionId,
      },
    });
  }, [isChecked, removeFilterLink, addFilterLink, navigate, optionId]);

  return (
    <div
      className={cn([
        'flex items-center gap-2',
        pending && 'pointer-events-none delay-500',
      ])}
    >
      <Checkbox
        aria-label={optionLabel}
        checked={isChecked}
        id={optionId}
        onCheckedChange={handleToggleFilter}
      />
      <Label
        className={cn([
          'w-fit cursor-pointer text-sm font-normal lg:transition-opacity lg:hover:opacity-70',
        ])}
        htmlFor={optionId}
      >
        {optionLabel}
      </Label>
      {`(${option?.count})`}
    </div>
  );
}

const PRICE_RANGE_FILTER_DEBOUNCE = 500;

export function PriceRangeFilter({
  appliedFilters,
}: {
  appliedFilters: AppliedFilter[];
}) {
  const location = useLocation();
  const params = useMemo(
    () => new URLSearchParams(location.search),
    [location.search],
  );
  const priceFilter = params.get(`${FILTER_URL_PREFIX}price`);
  const price = priceFilter
    ? (JSON.parse(priceFilter) as ProductFilter['price'])
    : undefined;
  const min = isNaN(Number(price?.min)) ? 0 : Number(price?.min);
  const max = isNaN(Number(price?.max)) ? 500 : Number(price?.max);
  const navigate = useNavigate();
  const {optimisticData} =
    useOptimisticNavigationData<boolean>('clear-all-filters');

  const [minPrice, setMinPrice] = useState(min);
  const [maxPrice, setMaxPrice] = useState(max);

  useEffect(() => {
    if (optimisticData) {
      setMinPrice(0);
      setMaxPrice(500);
    }
  }, [optimisticData]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (minPrice === 0 && maxPrice === 500) {
        params.delete(`${FILTER_URL_PREFIX}price`);
        navigate(`${location.pathname}?${params.toString()}`, {
          preventScrollReset: true,
          replace: true,
        });
        return;
      }

      const price = {
        ...(minPrice === undefined ? {} : {min: minPrice}),
        ...(maxPrice === undefined ? {} : {max: maxPrice}),
      };

      const newParams = filterInputToParams({price}, params);
      navigate(`${location.pathname}?${newParams.toString()}`, {
        preventScrollReset: true,
        replace: true,
      });
    }, PRICE_RANGE_FILTER_DEBOUNCE);

    return () => clearTimeout(timeout);
  }, [minPrice, maxPrice]);

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxPrice - 1);
    setMinPrice(value);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minPrice + 1);
    setMaxPrice(value);
  };

  return (
    <div className="flex flex-col gap-4 px-2">
      <div className="relative flex flex-col space-y-5 mt-3">
        <div className="flex flex-col w-full space-y-2">
          <input
            type="range"
            min={0}
            max={500}
            step={1}
            value={minPrice}
            onChange={handleMinChange}
            className="accent-[#F5A759]"
          />
          <span className="text-gray-500">Min A$ {minPrice}</span>
        </div>
        <div className="flex flex-col w-full space-y-3">
          <input
            type="range"
            min={0}
            max={500}
            step={1}
            value={maxPrice}
            onChange={handleMaxChange}
            className="accent-[#F5A759]"
          />
          <span className="text-gray-500">Max A$ {maxPrice}</span>
        </div>
      </div>
    </div>
  );
}

function getAppliedFilter(
  option: Filter['values'][0],
  appliedFilters: AppliedFilter[],
) {
  return appliedFilters.find((appliedFilter) => {
    const optionInput = typeof option.input === 'string' 
      ? JSON.parse(option.input)
      : option.input;
    
    return JSON.stringify(optionInput) === JSON.stringify(appliedFilter.filter);
  });
}

function getAppliedFilterLink(
  filter: AppliedFilter,
  params: URLSearchParams,
  location: Location,
) {
  const paramsClone = new URLSearchParams(params);
  Object.entries(filter.filter).forEach(([key, value]) => {
    const fullKey = FILTER_URL_PREFIX + key;
    paramsClone.delete(fullKey, JSON.stringify(value));
  });
  return `${location.pathname}?${paramsClone.toString()}`;
}

function getFilterLink(
  rawInput: ProductFilter | string,
  params: URLSearchParams,
  location: ReturnType<typeof useLocation>,
) {
  const paramsClone = new URLSearchParams(params);
  const input = typeof rawInput === 'string' ? rawInput : JSON.stringify(rawInput);
  const newParams = filterInputToParams(input, paramsClone);
  return `${location.pathname}?${newParams.toString()}`;
}

function filterInputToParams(
  rawInput: ProductFilter | string,
  params: URLSearchParams,
) {
  const input =
    typeof rawInput === 'string'
      ? (JSON.parse(rawInput) as ProductFilter)
      : rawInput;

  Object.entries(input).forEach(([key, value]) => {
    const paramKey = `${FILTER_URL_PREFIX}${key}`;
    const paramValue = JSON.stringify(value);
    
    if (key === 'price') {
      // For price, we want to overwrite
      params.set(paramKey, paramValue);
    } else if (params.has(paramKey)) {
      // If the parameter already exists, don't add it again
      const existingValue = params.get(paramKey);
      if (existingValue !== paramValue) {
        params.append(paramKey, paramValue);
      }
    } else {
      params.append(paramKey, paramValue);
    }
  });

  return params;
}

export const FILTER_URL_PREFIX = 'filter.';

export type AppliedFilter = {
  filter: ProductFilter;
  label: string;
};

export function getFiltersFromParam(searchParams: URLSearchParams) {
  const {reverse, sortKey} = getSortValuesFromParam(
    searchParams.get('sort') as any,
  );

  const filters = [...searchParams.entries()].reduce(
    (filters, [key, value]) => {
      if (key.startsWith(FILTER_URL_PREFIX)) {
        const filterKey = key.substring(FILTER_URL_PREFIX.length);
        filters.push({
          [filterKey]: JSON.parse(value),
        });
      }
      return filters;
    },
    [] as ProductFilter[],
  );

  return {
    filters,
    reverse,
    sortKey,
  };
}

export function getSortValuesFromParam(sortParam: any | null): {
  reverse: boolean;
  sortKey: ProductCollectionSortKeys;
} {
  switch (sortParam) {
    case 'price-high-low':
      return {
        reverse: true,
        sortKey: 'PRICE',
      };
    case 'price-low-high':
      return {
        reverse: false,
        sortKey: 'PRICE',
      };
    case 'best-selling':
      return {
        reverse: false,
        sortKey: 'BEST_SELLING',
      };
    case 'newest':
      return {
        reverse: true,
        sortKey: 'CREATED',
      };
    case 'featured':
      return {
        reverse: false,
        sortKey: 'MANUAL',
      };
    default:
      return {
        reverse: false,
        sortKey: 'BEST_SELLING',
      };
  }
}

export function getAppliedFilters({
  collection,
  searchParams,
}: {
  collection?: any;
  searchParams: URLSearchParams;
}) {
  const {filters} = getFiltersFromParam(searchParams);

  const allFilterValues = collection?.products?.filters?.flatMap(
    (filter) => filter.values,
  );

  return filters
    .map((filter) => {
      const foundValue = allFilterValues?.find((value) => {
        const valueInput = JSON.parse(value.input as string) as ProductFilter;
        // special case for price, the user can enter something freeform (still a number, though)
        // that may not make sense for the locale/currency.
        // Basically just check if the price filter is applied at all.
        if (valueInput.price && filter.price) {
          return true;
        }
        return (
          // This comparison should be okay as long as we're not manipulating the input we
          // get from the API before using it as a URL param.
          JSON.stringify(valueInput) === JSON.stringify(filter)
        );
      });
      if (!foundValue) {
        // eslint-disable-next-line no-console
        console.error('Could not find filter value for filter', filter);
        return null;
      }

      return {
        filter,
        label: foundValue.label,
      };
    })
    .filter((filter): filter is NonNullable<typeof filter> => filter !== null);
}
