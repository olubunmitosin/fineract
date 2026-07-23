(function (window) {
  window['env'] = window['env'] || {};

  // BackEnd Environment variables
  window['env']['fineractApiUrls'] = 'http://localhost:8080';
  window['env']['fineractApiUrl'] = 'http://localhost:8080';

  window['env']['apiProvider'] = '/fineract-provider/api';
  window['env']['apiVersion'] = '/v1';

  window['env']['fineractPlatformTenantId'] = 'default';
  window['env']['fineractPlatformTenantIds'] = 'default';

  // Language Environment variables
  window['env']['defaultLanguage'] = 'en';
  window['env']['supportedLanguages'] = 'en';

  window['env']['preloadClients'] = 'true';

  // Char delimiter to Export CSV options: ',' ';' '|' ' '
  window['env']['defaultCharDelimiter'] = ',';

  // Display or not the BackEnd Info
  window['env']['displayBackEndInfo'] = 'true';

  // Display or not the Tenant Selector
  window['env']['displayTenantSelector'] = 'true';

  // Time in seconds for Notifications, default 60 seconds
  window['env']['waitTimeForNotifications'] = '60';

  // Time in seconds for COB Catch-Up, default 30 seconds
  window['env']['waitTimeForCOBCatchUp'] = '30';

  // Time in milliseconds for Session idle timeout, default 300000 seconds
  window['env']['sessionIdleTimeout'] = '300000';

  // OAuth Server Enabled (empty string = falsy in JS, avoids truthy string bug)
  window['env']['oauthServerEnabled'] = '';

  // OAuth Server URL
  window['env']['oauthServerUrl'] = 'http://localhost:8080';

  // OAuth Client Id
  window['env']['oauthAppId'] = 'community-app';

  // Min Password length
  window['env']['minPasswordLength'] = '8';

  window['env']['vNextApiUrl'] = 'http://localhost:8080';
  window['env']['vNextApiProvider'] = '/fineract-provider/api';
  window['env']['vNextApiVersion'] = '/v1';
  window['env']['interbankTransfers'] = 'false';
})(this);
