#!/bin/sh
sed -i 's|"https://"|"http://"|g' /usr/share/nginx/html/scripts/routes-initialTasks-webstorage-configuration.*.js
sed -i 's|"https://demo.mifos.io"|"http://localhost:8080"|g' /usr/share/nginx/html/scripts/routes-initialTasks-webstorage-configuration.*.js
sed -i 's|"http://demo.mifos.io"|"http://localhost:8080"|g' /usr/share/nginx/html/scripts/routes-initialTasks-webstorage-configuration.*.js
