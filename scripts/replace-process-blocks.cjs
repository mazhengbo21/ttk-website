const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '../src/pages/zh/products/[slug].astro');
let content = fs.readFileSync(filePath, 'utf-8');

const oldBlock = `          <!-- Card: 适配工艺 -->
          {product.processes.length ? (
            <div class="rounded-[18px] bg-white p-7 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:-translate-y-1">
              <h2 class="text-lg font-semibold text-[#001f61] leading-tight mb-4">适配工艺</h2>
              <div class="space-y-2">
                {product.processes.map((process, index) => (
                  <a href="/zh/processes/" class="flex items-center justify-between rounded-xl bg-[#f5f5f7] px-4 py-3 text-[14px] font-medium text-[#1d1d1f] hover:bg-[#e8e8ed] transition-colors">
                    <span><span class="text-[#6e6e73] font-mono text-[12px]">{(index + 1).toString().padStart(2, "0")}</span> {process}</span>
                    <svg class="w-4 h-4 text-[#6e6e73]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </a>
                ))}
              </div>
            </div>
          ) : null}`;

const newBlock = `          <!-- Card: 适配工艺 -->
          {product.processes.length ? (
            <div class="rounded-[18px] bg-white p-7 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:-translate-y-1">
              <h2 class="text-lg font-semibold text-[#001f61] leading-tight mb-4">适配工艺</h2>
              <div class="flex flex-wrap gap-2">
                {product.processes.map((process) => (
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3 py-1.5 text-[13px] font-medium text-[#1d1d1f]">
                    <span class="material-symbols-outlined text-base text-[#001f61]">{getProcessIcon(process)}</span>
                    {process}
                  </span>
                ))}
              </div>
            </div>
          ) : null}`;

const count = (content.match(new RegExp(oldBlock.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
console.log('Found ' + count + ' occurrences of old process block');

content = content.split(oldBlock).join(newBlock);
fs.writeFileSync(filePath, content, 'utf-8');
console.log('Process blocks updated successfully');
