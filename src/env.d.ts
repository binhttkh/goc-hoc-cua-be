/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />
declare const __SINGLE__: boolean;
declare const __CONTENT__: string;
declare module 'virtual:legacy-app';
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_AUTH_GOOGLE?: string;
}
