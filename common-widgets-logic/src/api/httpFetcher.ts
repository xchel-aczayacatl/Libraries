/**
 * httpFetcher performs an HTTP request to the specified URL and returns the response parsed as JSON.
 *
 * @param   {URL<T>}      url  An instance of URL that represents the endpoint to fetch the data from.
 *
 * @return  {Promise<T>}       A promise that resolves to the data of type T fetched from the API.
 */
export const httpFetcher = async <T>(url: URL): Promise<T> => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
}