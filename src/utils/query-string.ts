/**
 * Represents a query parameter for a URL.
 */
export interface query {
  name: string;
  value: number | string;
}

/**
 * Generates a query string from an array of Query objects.
 *
 * @param {Query[]} queries - An array of objects representing the query parameters.
 * @returns {string} - A query string to be used in a URL.
 *
 * @example
 * // Example usage:
 * const queries: Query[] = [
 *   { name: "search", value: "openai" },
 *   { name: "page", value: 1 },
 *   { name: "sort", value: "desc" }
 * ];
 * const result = queryString(queries);
 * console.log(result); // Output: "?search=openai&page=1&sort=desc"
 */
export function queryString(querys: query[]): string {
  const query = querys.map((query) => `${query.name}=${query.value}`).join("&");
  return "?" + query;
}
