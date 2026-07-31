import { signRequest, bodyMd5 } from "../auth/linkSignature";
import * as defaultConfig from "../config/defaultConfig";

/**
 * buildSignedUrl 
 *
 * @return  {[type]}  [return description]
 */
export const buildSignedUrl = (
    path: string,
    extraQueries: Record<string, string> = {}
): URL => {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const baseRequest: Record<string, string> = {
        auth_key: defaultConfig.getUserName(),
        auth_timestamp: timestamp,
        body_md5: bodyMd5(),
        ...extraQueries
    }
    const signature = signRequest(path, baseRequest, defaultConfig.getSecret());
    baseRequest.auth_signature = signature;

    return new URL(`https://${defaultConfig.getApiUrl()}/${path}?${new URLSearchParams(baseRequest)}`);
}

/**
 * buildUnsignedUrl
 *
 * Builds a plain URL without any authentication signatures.
 * Use this for public API endpoints that do not require signed requests.
 *
 * @param   {string}                    path         The API endpoint path.
 * @param   {Record<string, string>}    extraQueries  Optional additional query parameters.
 *
 * @return  {URL}  The constructed URL.
 */
export const buildUnsignedUrl = (
    path: string,
    extraQueries: Record<string, string> = {}
): URL => {
    return new URL(`https://${defaultConfig.getApiUrl()}/${path}?${new URLSearchParams(extraQueries)}`);
}