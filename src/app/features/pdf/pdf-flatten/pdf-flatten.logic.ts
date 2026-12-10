import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function flattenPdfFormFields(
  file: File,
): Promise<{ blob: Blob; flattenedFieldCount: number; pageCount: number }> {
  const doc = await loadPdfLibDoc(file);
  const form = doc.getForm();
  const fieldCount = form.getFields().length;
  if (fieldCount > 0) {
    form.flatten();
  }
  return {
    blob: await savePdfLibBlob(doc),
    flattenedFieldCount: fieldCount,
    pageCount: doc.getPageCount(),
  };
}
