/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DEMO_MODE?: string;
  readonly VITE_SITE_URL?: string;
  readonly VITE_APPOINTMENT_API_URL?: string;
  readonly VITE_CONTACT_API_URL?: string;
  readonly VITE_WHATSAPP_ENABLED?: string;
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_ALLOW_INDEXING?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
