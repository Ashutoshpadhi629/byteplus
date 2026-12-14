/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_RTC_APP_ID?: string;
  readonly VITE_RTC_ROOM_ID?: string;
  readonly VITE_RTC_TOKENS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
