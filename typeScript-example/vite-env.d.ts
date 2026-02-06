interface ImportMetaEnv {
  readonly VITE_MASCOTTE_API_KEY: string;
  readonly VITE_MASCOTTE_USER_TOKEN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
