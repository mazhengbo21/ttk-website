// Patch Strapi 5 bugs
const fs = require('fs');
const path = require('path');

// Patch Filters.js
const filtersJs = path.resolve(__dirname, '../node_modules/@strapi/content-manager/dist/admin/pages/ListView/components/Filters.js');
const filtersMjs = path.resolve(__dirname, '../node_modules/@strapi/content-manager/dist/admin/pages/ListView/components/Filters.mjs');
[ filtersJs, filtersMjs ].forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');
  const old = "const { mainField: mainFieldName = '', label } = metadata[name].list;";
  const replacement = "const { mainField: mainFieldName = '', label } = (metadata[name]||{}).list||{};";
  if (content.includes(old)) {
    content = content.replaceAll(old, replacement);
    fs.writeFileSync(file, content);
    console.log('Patched Filters:', path.basename(file));
  }
});

// Patch Vite bundle if exists
const depsDir = path.resolve(__dirname, '../node_modules/.strapi/vite/deps');
if (fs.existsSync(depsDir)) {
  fs.readdirSync(depsDir).filter(f => f.startsWith('ListViewPage') && f.endsWith('.js')).forEach(f => {
    const file = path.join(depsDir, f);
    let content = fs.readFileSync(file, 'utf8');
    let changed = false;
    
    // Fix 1: metadata[name].list → (metadata[name]||{}).list||{}
    if (content.includes('metadata[name].list;') && !content.includes('(metadata[name]||{})')) {
      content = content.replaceAll('metadata[name].list;', '(metadata[name]||{}).list||{};');
      changed = true;
    }
    
    // Fix 2: list.settings.pageSize.toString() → (list.settings?.pageSize||10).toString()
    if (content.includes('list.settings.pageSize.toString()') && !content.includes('list.settings?.pageSize')) {
      content = content.replaceAll('list.settings.pageSize.toString()', '(list.settings?.pageSize||10).toString()');
      changed = true;
    }
    
    if (changed) {
      fs.writeFileSync(file, content);
      console.log('Patched Vite bundle:', f);
    }
  });
}

// Also patch the running Vite bundle directly (the above might miss it)
const deps = path.resolve(__dirname, '../node_modules/.strapi/vite/deps');
if (fs.existsSync(deps)) {
  fs.readdirSync(deps).filter(f => f.startsWith('ListView') && f.endsWith('.js')).forEach(f => {
    const fp = path.join(deps, f);
    let c = fs.readFileSync(fp, 'utf8');
    let changed = false;
    if (c.includes('metadata[name].list;') && !c.includes('(metadata[name]||{}).list||{};')) {
      c = c.replace(/metadata\[name\]\.list;/g, '(metadata[name]||{}).list||{};');
      changed = true;
    }
    if (c.includes('list.settings.pageSize.toString()') && !c.includes('list.settings?.pageSize')) {
      c = c.replace(/list\.settings\.pageSize\.toString\(\)/g, '(list.settings?.pageSize||10).toString()');
      changed = true;
    }
    if (changed) { fs.writeFileSync(fp, c); console.log('Vite patch:', f); }
  });
}
