export interface RuntimeConfig {
  username?: string
  secret?: string
  apiUrl?: string
  leagueId?: string
  seasonId?: string
}

let runtimeConfig: RuntimeConfig = {}

export function setRuntimeConfig(config: RuntimeConfig) {
  runtimeConfig = config
}

export function getRuntimeConfig(): RuntimeConfig {
  return runtimeConfig
}