/**
 * Centralized configuration for revalidation times.
 * This makes it easy to maintain and adjust caching strategies.
 */
/**
* Revalidation time for the product catalog page (1 hour)
* Balances SEO/performance with data freshness
*/
export const CATALOG_REVALIDATE = 3600;

/**
* Revalidation time for individual product pages (24 hours)
* Products change less frequently, so longer cache is acceptable
*/
export const PRODUCT_REVALIDATE = 86400;

/**
* FakeStoreAPI base URL
*/
export const API_BASE_URL = "https://fakestoreapi.com";
