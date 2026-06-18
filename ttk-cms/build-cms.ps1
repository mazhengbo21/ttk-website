Set-Location 'E:\Documents\TTK\ttk-cms'
$env:NODE_ENV = 'production'
D:\AI\node\node.exe D:\AI\node\node_modules\npm\bin\npm-cli.js run build 2>&1 | Out-File strapi-build.log -Encoding utf8
