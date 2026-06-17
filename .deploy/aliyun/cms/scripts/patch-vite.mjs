// Auto-patch Vite deps to fix Strapi 5 metadata crash
const fs = require('fs');
const path = require('path');
const depsDir = path.resolve(__dirname, 'node_modules/.strapi/vite/deps');
if (!fs.existsSync(depsDir)) return;
const files = fs.readdirSync(depsDir).filter(f => f.startsWith('ListViewPage') && f.endsWith('.js'));
files.forEach(f => {
  const file = path.join(depsDir, f);
  let content = fs.readFileSync(file, 'utf8');
  if (!content.includes('(metadata[name]||{}).list||{}')) {
    content = content.replace(
      /const { mainField: mainFieldName = ''', label } = metadata[name].list;/g,
      'const { mainField: mainFieldName = "", label } = (metadata[name]||{}).list||{};'
    );
    fs.writeFileSync(file, content);
    console.log('Patched:', f);
  }
});
