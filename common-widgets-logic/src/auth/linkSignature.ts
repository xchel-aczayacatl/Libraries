import md5 from 'md5';
import { HmacSHA256 } from 'crypto-js';

export const signRequest = (path: string,queries: Record<string, string>, secretKey: string): string => {
    const queriesString: string = Object.entries(queries).map(([key, value]) => `${key}=${value}`).join('&');
    const requestString = `GET\n/${path}\n${queriesString}`;
    return HmacSHA256(requestString, secretKey).toString();
}

export const bodyMd5 = (body: string = '') => md5(body);