import { buildSignedUrl, buildUnsignedUrl } from "./urlBuilder";
import { httpFetcher } from "./httpFetcher";

/**
 * fetchFromApi builds a URL to the API and fetches the data from that URL.
 *
 * @param   {string}                    path           The API endpoint path to fetch data from.
 * @param   {Record<string, string>}    [extraQueries={}]  An optional object containing additional query parameters to include in the request.
 * @param   {boolean}                   [signed=true]  When true (default), the request URL is signed with auth credentials.
 *                                                     Pass false for public endpoints that do not require authentication.
 *
 * @return  {Promise<T>}  A promise that resolves to the data of type T fetched from the API.
 */
export const fetchFromApi = <T>(
    path: string,
    extraQueries: Record<string, string> = {},
    signed: boolean = true
) => {
    const url = signed
        ? buildSignedUrl(path, extraQueries)
        : buildUnsignedUrl(path, extraQueries);
    return httpFetcher<T>(url);
}