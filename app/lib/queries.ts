export const ALL_COLLECTIONS_QUERY = `#graphql
  query GetAllCollections {
    collections(first: 5) {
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
          articles(first: 4) {
            edges {
              node {
                id
                title
                handle
                publishedAt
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