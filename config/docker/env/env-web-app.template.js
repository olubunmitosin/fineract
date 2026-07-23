(function (window) {
  window['env'] = window['env'] || {};

  // BackEnd Environment variables
  window['env']['fineractApiUrls'] = '${MIFOS_API_URL}';
  window['env']['fineractApiUrl'] = '${MIFOS_API_URL}';

  window['env']['apiProvider'] = '${MIFOS_API_PROVIDER:-fineract}';
  window['env']['apiVersion'] = '${MIFOS_API_VERSION}';

  window['env']['fineractPlatformTenantId'] = '${MIFOS_TENANT_ID}';
  window['env']['fineractPlatformTenantIds'] = '${MIFOS_TENANT_IDS}';

  // Language Environment variables
  window['env']['defaultLanguage'] = '${MIFOS_DEFAULT_LANGUAGE:-en}';
  window['env']['supportedLanguages'] = '${MIFOS_SUPPORTED_LANGUAGES:-en}';

  window['env']['preloadClients'] = '${MIFOS_PRELOAD_CLIENTS:-true}';

  // Char delimiter to Export CSV options: ',' ';' '|' ' '
  window['env']['defaultCharDelimiter'] = '${MIFOS_DEFAULT_CHAR_DELIMITER:-,}';

  // Display or not the BackEnd Info
  window['env']['displayBackEndInfo'] = '${MIFOS_DISPLAY_BACKEND_INFO:-true}';

  // Display or not the Tenant Selector
  window['env']['displayTenantSelector'] = '${MIFOS_DISPLAY_TENANT_SELECTOR:-true}';

  // Time in seconds for Notifications, default 60 seconds
  window['env']['waitTimeForNotifications'] = '${MIFOS_WAIT_TIME_FOR_NOTIFICATIONS:-60}';

  // Time in seconds for COB Catch-Up, default 30 seconds
  window['env']['waitTimeForCOBCatchUp'] = '${MIFOS_WAIT_TIME_FOR_CATCHUP:-30}';

  // Time in milliseconds for Session idle timeout, default 300000 seconds
  window['env']['sessionIdleTimeout'] = '${MIFOS_SESSION_IDLE_TIMEOUT:-300000}';

  // OAuth Server Enabled
  window['env']['oauthServerEnabled'] = '${MIFOS_OAUTH_SERVER_ENABLED:-false}';

  // OAuth Server URL
  window['env']['oauthServerUrl'] = '${MIFOS_OAUTH_SERVER_URL:-}';

  // OAuth Client Id
  window['env']['oauthAppId'] = '${MIFOS_OAUTH_CLIENT_ID:-}';

  // Min Password length
  window['env']['minPasswordLength'] = '${MIFOS_MIN_PASSWORD_LENGTH:-8}';

  window['env']['vNextApiUrl'] = '${VNEXT_API_URL}';
  window['env']['vNextApiProvider'] = '${VNEXT_API_PROVIDER}';
  window['env']['vNextApiVersion'] = '${VNEXT_API_VERSION}';
  window['env']['interbankTransfers'] = '${VNEXT_INTERBANK_TRANSFERS}';
})(this);