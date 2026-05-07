/**
 * products/ProductService.js
 * All API communication for products — Fetch API with caching.
 */

const BASE_URL = 'https://fakestoreapi.com';

// Simple in-memory cache — avoids redundant API calls during session
const _cache = new Map();

/**
 * Generic fetcher with error handling
 */
const _fetch = async (endpoint) => {
  if (_cache.has(endpoint)) return _cache.get(endpoint);

  const res = await fetch(`${BASE_URL}${endpoint}`);
  if (!res.ok) throw new Error(`API Error: ${res.status} ${res.statusText}`);

  const data = await res.json();
  _cache.set(endpoint, data);
  return data;
};

/**
 * Get all products
 * @returns {Promise<Product[]>}
 */
export const fetchAllProducts = () => _fetch('/products');

/**
 * Get single product by ID
 * @param {number} id
 */
export const fetchProductById = (id) => _fetch(`/products/${id}`);

/**
 * Get all categories
 * @returns {Promise<string[]>}
 */
export const fetchCategories = () => _fetch('/products/categories');

/**
 * Get products by category
 * @param {string} category
 */
export const fetchByCategory = (category) =>
  _fetch(`/products/category/${encodeURIComponent(category)}`);

// ── Client-side filtering / sorting helpers ──────────────────

/**
 * Filter products by search query (title match)
 * @param {Product[]} products
 * @param {string} query
 */
export const filterBySearch = (products, query) => {
  if (!query.trim()) return products;
  const q = query.toLowerCase().trim();
  return products.filter((p) => p.title.toLowerCase().includes(q));
};

/**
 * Filter products by category
 * @param {Product[]} products
 * @param {string} category - 'all' to skip filter
 */
export const filterByCategory = (products, category) => {
  if (!category || category === 'all') return products;
  return products.filter((p) => p.category === category);
};

/**
 * Sort products
 * @param {Product[]} products
 * @param {'default'|'price-asc'|'price-desc'|'rating'} mode
 */
export const sortProducts = (products, mode) => {
  const copy = [...products];
  switch (mode) {
    case 'price-asc':  return copy.sort((a, b) => a.price - b.price);
    case 'price-desc': return copy.sort((a, b) => b.price - a.price);
    case 'rating':     return copy.sort((a, b) => b.rating.rate - a.rating.rate);
    default:           return copy;
  }
};
