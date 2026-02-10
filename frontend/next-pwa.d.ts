declare module "next-pwa" {
  import { NextConfig } from "next"

  interface PWAConfig {
    dest: string
    register?: boolean
    skipWaiting?: boolean
    disable?: boolean
    scope?: string
    sw?: string
    runtimeCaching?: unknown[]
    buildExcludes?: string[]
    publicExcludes?: string[]
    fallbacks?: {
      document?: string
      image?: string
      audio?: string
      video?: string
      font?: string
    }
    cacheOnFrontEndNav?: boolean
    reloadOnOnline?: boolean
    subdomainPrefix?: string
  }

  function withPWAInit(config: PWAConfig): (nextConfig: NextConfig) => NextConfig
  export default withPWAInit
}
