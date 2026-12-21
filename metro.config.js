// Sentry: adds debug ids to the bundles so crash reports map back to the source (src/lib/monitoring.ts).
const { getSentryExpoConfig } = require('@sentry/react-native/metro');

module.exports = getSentryExpoConfig(__dirname);
