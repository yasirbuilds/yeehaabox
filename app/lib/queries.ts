export const ALL_COLLECTIONS_QUERY = `#graphql
  query GetCollections {
    collections(first: 4) {
      edges {
        node {
          id
          title
          handle
          image {
            url
            altText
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
        }
      }
    }
  }
`;
