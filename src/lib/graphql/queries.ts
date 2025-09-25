import { gql } from '@apollo/client';

export const GET_PRODUCTS = gql`
  query GetProducts {
    search(options: {
      currency: GBP
      shippingDestination: GB
      limit: 24
      offset: 0
      sort: "POPULARITY"
      facets: []
    }, query: "*") {
      productList {
        products {
          sku
          title
          url
          images(limit: 1) {
            thumbnail
            largeProduct
          }
          variants {
            sku
            title
            choices {
              optionKey
              key
              title
            }
            price(currency: GBP, shippingDestination: GB) {
              price {
                amount
                currency
              }
              rrp {
                amount
                currency
              }
            }
            inStock
            availabilityMessage
          }
          brand {
            name
          }
          reviews {
            total
            averageScore
          }
        }
        total
        hasMore
      }
    }
  }
`;

export const GET_PRODUCT = gql`
  query GetProduct($sku: SKU!, $currency: Currency!, $shippingDestination: Country!) {
    product(sku: $sku, strict: true) {
      sku
      title
      url
      images(limit: 10) {
        thumbnail
        largeProduct
        zoom
      }
      variants {
        sku
        title
        choices {
          optionKey
          key
          title
        }
        price(currency: $currency, shippingDestination: $shippingDestination) {
          price {
            amount
            currency
          }
          rrp {
            amount
            currency
          }
        }
        inStock
        availabilityMessage
        maxPerOrder
        content(keys: ["description", "features", "specifications"]) {
          key
          value {
            ... on ProductContentStringValue {
              value
            }
            ... on ProductContentRichContentValue {
              value {
                content
              }
            }
          }
        }
      }
      options {
        key
        localizedKey
        choices {
          key
          title
        }
      }
      brand {
        name
      }
      reviews {
        total
        averageScore
        reviews(offset: 0, limit: 5) {
          reviews {
            title
            authorName
            posted
            elements {
              ... on TextReviewElement {
                key
                value
              }
              ... on RatingReviewElement {
                key
                maxScore
                score
              }
            }
            positiveVotes
            negativeVotes
          }
        }
      }
      recommendations(type: FREQUENTLY_BOUGHT_TOGETHER, limit: 4) {
        sku
        title
        images(limit: 1) {
          thumbnail
        }
        variants {
          price(currency: $currency, shippingDestination: $shippingDestination) {
            price {
              amount
              currency
            }
          }
        }
      }
    }
  }
`;

export const GET_CATEGORIES = gql`
  query GetCategories {
    search(options: {
      currency: GBP
      shippingDestination: GB
      limit: 20
      offset: 0
    }, query: "") {
      productList {
        facets {
          ... on SimpleFacet {
            facetName
            facetHeader
            options {
              optionName
              displayName
              matchedProductCount
            }
          }
        }
      }
    }
  }
`;
