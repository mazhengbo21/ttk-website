export default {
  async beforeCreate(event: any) {
    const { data } = event.params;
    if (!data.slug) {
      data.slug = generateSlug(data);
    }
  },
  async beforeUpdate(event: any) {
    const { data } = event.params;
    // Only regenerate if name_zh or functions changed
    if (data.nameZh || data.functions || data.usages || data.composition) {
      data.slug = generateSlug({ ...event.params.data });
    }
  },
};

function generateSlug(data: any): string {
  let parts: string[] = [];

  // Function keywords
  let funcs: any[] = [];
  try { funcs = typeof data.functions === 'string' ? JSON.parse(data.functions) : (data.functions || []); } catch(e) {}
  const funcKeywords = funcs.slice(0, 2).map((f: any) => f.en || f.zh || '').join('-')
    .replace(/[^a-zA-Z0-9\s-]/g, '').replace(/\s+/g, '-').toLowerCase();
  if (funcKeywords) parts.push(funcKeywords);

  // Usage keywords
  let usages: any[] = [];
  try { usages = typeof data.usages === 'string' ? JSON.parse(data.usages) : (data.usages || []); } catch(e) {}
  const usageKeywords = usages.slice(0, 1).map((u: any) => u.en || u.zh || '').join('-')
    .replace(/[^a-zA-Z0-9\s-]/g, '').replace(/\s+/g, '-').toLowerCase();
  if (usageKeywords) parts.push(usageKeywords);

  // Material
  const comp = (data.composition || '').toLowerCase();
  if (comp.includes('nylon') || comp.includes('锦纶')) parts.push('nylon');
  else if (comp.includes('polyester') || comp.includes('涤纶')) parts.push('polyester');
  else if (comp.includes('spandex') || comp.includes('氨纶')) parts.push('spandex');

  // Product code
  if (data.code) {
    parts.push(data.code.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase().replace(/--+/g, '-'));
  }

  return parts.join('-').replace(/--+/g, '-').replace(/^-+|-+$/g, '').slice(0, 200) || 'fabric';
}
