@echo off
echo Starting Strapi CMS...
cd /d E:\Documents\TTK\ttk-cms
set HOST=0.0.0.0
set PORT=1337
set NODE_ENV=development
node node_modules/@strapi/strapi/bin/strapi.js develop
pause