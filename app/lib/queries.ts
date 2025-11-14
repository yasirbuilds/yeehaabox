export const ALL_COLLECTIONS_QUERY = `#graphql
  query GetCollections {
    collections(first: 250) {
      edges {
        node {
          id
          title
          handle
          image {
            url
            altText
          }
          metafield(namespace: "custom", key: "Category") {
            value
          }
        }
      }
    }
  }
`;

export const OUR_PRODUCTS_QUERY = `#graphql
  query GetFirstSixProducts {
    products(first: 9, sortKey: CREATED_AT, reverse: true) {
      edges {
        node {
          id
          title
          handle
          description
          variants(first: 1) {
            nodes {
              id
              availableForSale
              quantityAvailable
              compareAtPrice {
                amount
                currencyCode
              }
              price {
                amount
                currencyCode
              }
            }
          }
          featuredImage {
            url
            altText
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
            maxVariantPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

export const FEATURED_PRODUCTS_QUERY = `#graphql
  query GetFeaturedProducts {
    products(first: 6, query: "tag:featured") {
      edges {
        node {
          id
          title
          handle
          variants(first: 1) {
          nodes {
            id
            availableForSale
            quantityAvailable
            compareAtPrice {
              amount
              currencyCode
            }
            price {
              amount
              currencyCode
            }
          }
        }
          featuredImage {
            url
            altText
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

export const BLOGS_QUERY = `#graphql
  query GetBlogs {
    blogs(first: 4) {
      edges {
        node {
          id
          title
          handle
          articles(first: 4, sortKey: PUBLISHED_AT, reverse: true) {
            edges {
              node {
                id
                title
                handle
                publishedAt
                tags
                image {
                  url
                  altText
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const COLLECTION_PRODUCTS_QUERY = `#graphql
  query CollectionProducts(
    $handle: String!
    $first: Int = 8
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      products(
        first: $first,
        sortKey: BEST_SELLING,
      ) {
        edges {
          node {
            id
            title
            handle
            variants(first: 1) {
              nodes {
                id
                availableForSale
                compareAtPrice {
                  amount
                  currencyCode
                }
                price {
                  amount
                  currencyCode
                }
              }
            }
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            featuredImage {
              url
              altText
            }
          }
        }
      }
    }
  }
`;

export const FILTER_QUERY = `#graphql
  query CollectionFilters(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      products(first: 10) {
        filters {
          id
          label
          values {
            id
            label
            count
            input
          }
        }
      }
    }
  }
` as const;

export const HEADER_COLLECTIONS_QUERY = `#graphql
  query GetHeaderCollections {
    collections(first: 250, sortKey: TITLE) {
      edges {
        node {
          id
          title
          handle
          metafields(identifiers: [
            {namespace: "custom", key: "category"},
            {namespace: "custom", key: "collection_category"}
          ]) {
            key
            value
          }
        }
      }
    }
  }
`;

export const SPECIFIC_COLLECTIONS_PRODUCTS_QUERY = `#graphql
  query GetSpecificCollectionsProducts(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    boxingGloves: collection(handle: "boxing-gloves") {
      id
      title
      handle
      products(first: 6, sortKey: BEST_SELLING) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 2) {
              edges {
                node {
                  url
                  altText
                  width
                  height
                }
              }
            }
            options {
              id
              name
              values
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  availableForSale
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                  price {
                    amount
                    currencyCode
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
    beds: collection(handle: "beds") {
      id
      title
      handle
      products(first: 6, sortKey: BEST_SELLING) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 2) {
              edges {
                node {
                  url
                  altText
                  width
                  height
                }
              }
            }
            options {
              id
              name
              values
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  availableForSale
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                  price {
                    amount
                    currencyCode
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
    petBeds: collection(handle: "pet-beds") {
      id
      title
      handle
      products(first: 6, sortKey: BEST_SELLING) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 2) {
              edges {
                node {
                  url
                  altText
                  width
                  height
                }
              }
            }
            options {
              id
              name
              values
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  availableForSale
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                  price {
                    amount
                    currencyCode
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
    diningTables: collection(handle: "dining-tables") {
      id
      title
      handle
      products(first: 6, sortKey: BEST_SELLING) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 2) {
              edges {
                node {
                  url
                  altText
                  width
                  height
                }
              }
            }
            options {
              id
              name
              values
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  availableForSale
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
    toys: collection(handle: "toys") {
      id
      title
      handle
      products(first: 6, sortKey: BEST_SELLING) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 2) {
              edges {
                node {
                  url
                  altText
                  width
                  height
                }
              }
            }
            options {
              id
              name
              values
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  availableForSale
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                  price {
                    amount
                    currencyCode
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
    airPad: collection(handle: "air-pad") {
      id
      title
      handle
      products(first: 6, sortKey: BEST_SELLING) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 2) {
              edges {
                node {
                  url
                  altText
                  width
                  height
                }
              }
            }
            options {
              id
              name
              values
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  availableForSale
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                  price {
                    amount
                    currencyCode
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

//

export const COLLECTIONS_BY_CATEGORY_QUERY = `#graphql
  query CollectionsByCategory(
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(country: $country, language: $language) {
    collections(
      first: $first
      last: $last
      before: $startCursor
      after: $endCursor
    ) {
      nodes {
        id
        title
        handle
        image {
          id
          url
          altText
          width
          height
        }
        categoryMetafield: metafield(namespace: "custom", key: "Category") {
          value
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;
