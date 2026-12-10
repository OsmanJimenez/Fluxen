export function validateXmlStructure(xml: string): { valid: boolean; error: string | null; tagCount: number } {
  const s = xml.trim();
  if (!s) return { valid: false, error: 'XML vacío', tagCount: 0 };
  const stack: string[] = []; let tagCount = 0;
  const cleaned = s.replace(/<!--[\s\S]*?-->/g, '').replace(/<\?[\s\S]*?\?>/g, '').replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');
  const rx = /<(\/?)([A-Za-z_][\w:.-]*)([^>]*?)(\/?)>/g;
  let m: RegExpExecArray | null;
  while ((m = rx.exec(cleaned)) !== null) {
    const [, closing, tag, , selfClosing] = m;
    tagCount++;
    if (closing) {
      const top = stack.pop();
      if (top !== tag) return { valid: false, error: `Etiqueta de cierre </${tag}> inesperada (se esperaba </${top ?? 'ninguna'}>).`, tagCount };
    } else if (!selfClosing) {
      stack.push(tag);
    }
  }
  if (stack.length) return { valid: false, error: `Etiquetas sin cerrar: <${stack.join('>, <')}>.`, tagCount };
  if (tagCount === 0) return { valid: false, error: 'No se encontraron elementos XML.', tagCount: 0 };
  return { valid: true, error: null, tagCount };
}