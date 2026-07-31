import { getRuntimeConfig } from "./runtimeConfig"

export const getLeagueId = (): string =>
  getRuntimeConfig().leagueId ?? "1"

export const getSeasonId = (): string =>
  getRuntimeConfig().seasonId ?? "65"

export const getUserName = (): string => {
  const username = getRuntimeConfig().username
  if (!username) {
    throw new Error("Widget config error: username missing")
  }
  return username
}

export const getSecret = (): string => {
  const secret = getRuntimeConfig().secret
  if (!secret) {
    throw new Error("Widget config error: secret missing")
  }
  return secret
}

export const getApiUrl = (): string => {
  const apiUrl = getRuntimeConfig().apiUrl
  if (!apiUrl) {
    throw new Error("Widget config error: apiUrl missing")
  }
  return apiUrl
}