/**
 * API utilities for fetching data from FakeStoreAPI.
 * All functions are designed to work with Next.js Server Components.
 */

import { API_BASE_URL } from './config';
import { Product } from './types';

/**
 * Fetches all products from the API.
 */
export async function fetchAllProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}/products`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  
  return response.json();
}

/**
 * Fetches a single product by ID.
 * Returns null if product is not found.
 */
export async function fetchProductById(id: string): Promise<Product | null> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);
  
  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch product');
  }
  
  // FakeStoreAPI returns empty body for non-existent products
  // which causes JSON.parse to throw, so we handle it gracefully
  const text = await response.text();
  
  if (!text || text.trim() === '') {
    return null;
  }
  
  try {
    const product = JSON.parse(text);
    
    // Also handle null or empty object responses
    if (!product || (typeof product === 'object' && Object.keys(product).length === 0)) {
      return null;
    }
    
    return product;
  } catch {
    // If JSON parsing fails, the product doesn't exist
    return null;
  }
}

/**
 * Fetches all available product categories.
 */
export async function fetchCategories(): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/products/categories`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  
  return response.json();
}

/**
 * Fetches products filtered by category.
 */
export async function fetchProductsByCategory(category: string): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}/products/category/${encodeURIComponent(category)}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch products by category');
  }
  
  return response.json();
}

/**
 * Searches and filters products based on query and category.
 * Filtering is done client-side since FakeStoreAPI doesn't support search.
 */
export async function searchProducts(
  query?: string,
  category?: string
): Promise<Product[]> {
  let products: Product[];
  
  // If category is specified, fetch only that category
  if (category) {
    products = await fetchProductsByCategory(category);
  } else {
    products = await fetchAllProducts();
  }
  
  // If search query is specified, filter by title
  if (query) {
    const lowerQuery = query.toLowerCase();
    products = products.filter(product =>
      product.title.toLowerCase().includes(lowerQuery)
    );
  }
  
  return products;
}

