import * as Sentry from '@sentry/react-native';
import { isRunningInExpoGo } from 'expo';
import * as Updates from 'expo-updates';
import { Platform } from 'react-native';

/**
 * Crash and error reporting (Sentry). Only in store and tester builds with `EXPO_PUBLIC_SENTRY_DSN`: never in
 * development, on web (a test target only) or in the E2E demo. No personal data is sent (`sendDefaultPii: false`,
 * no user id or email), as the privacy notice promises.
 */
const DSN = process.env.EXPO_PUBLIC_SENTRY_DSN?.trim();

export const MONITORING_ENABLED = !!DSN && !__DEV__ && Platform.OS !== 'web' && process.env.EXPO_PUBLIC_E2E !== '1';

export function initMonitoring() {
  if (!MONITORING_ENABLED) return;
  Sentry.init({
    dsn: DSN,
    // The EAS build channel (preview, production) keeps tester crashes apart from store ones.
    environment: Updates.channel || 'production',
    sendDefaultPii: false,
    tracesSampleRate: 0.1,
    integrations: [Sentry.expoRouterIntegration({ enableTimeToInitialDisplay: !isRunningInExpoGo() })],
  });
}
