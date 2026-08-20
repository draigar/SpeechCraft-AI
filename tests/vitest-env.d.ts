declare module "vitest/config" {
  export interface UserConfig {
    test?: Record<string, any>;
    [key: string]: any;
  }
  export function defineConfig(config: UserConfig): UserConfig;
}
