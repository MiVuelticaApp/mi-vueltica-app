/**
 * Public website (mi-vueltica-web), e.g. `https://mivueltica.cr`. Shared plan links point to `<WEB_URL>/vueltica/<id>`:
 * with the app installed iOS and Android open it directly (universal links / App Links, set up in app.config.ts from
 * the same variable), otherwise the website shows the store buttons. Unset: links use the app scheme (`mivueltica://`).
 */
const raw = process.env.EXPO_PUBLIC_WEB_URL?.trim().replace(/\/+$/, '');

export const WEB_URL: string | null = raw ? raw : null;
