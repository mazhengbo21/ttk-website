// Patch Strapi 5 Filters.js to fix metadata crash
const fs = require('fs');
const path = require('path');

const filtersJs = path.resolve(__dirname, '../node_modules/@strapi/content-manager/dist/admin/pages/ListView/components/Filters.js');
const filtersMjs = path.resolve(__dirname, '../node_modules/@strapi/content-manager/dist/admin/pages/ListView/components/Filters.mjs');

[ filtersJs, filtersMjs ].forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');
  const old = "const { mainField: mainFieldName = '', label } = metadata[name].list;";
  const replacement = "const { mainField: mainFieldName = '', label } = (metadata[name]||{}).list||{};";
  if (content.includes(old)) {
    content = content.replace(old, replacement);
    fs.writeFileSync(file, content);
    console.log('Patched:', path.basename(file));
  }
});
