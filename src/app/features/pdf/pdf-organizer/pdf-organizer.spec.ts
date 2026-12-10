import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { exportOrganizedPdf, loadOrganizerSlots } from './pdf-organizer.logic';

describe('pdf-organizer logic', () => {
  it('reorders, duplicates, and rotates individual pages in a single export pass', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([200, 400]);
    doc.addPage([300, 400]);
    const file = new File([new Uint8Array(await doc.save())], 'deck.pdf');

    const slots = await loadOrganizerSlots(file);
    const plan = [
      { ...slots[1], extraRotation: 90 },
      slots[0],
      slots[0],
    ];
    const { blob, pageCount } = await exportOrganizedPdf(file, plan);
    expect(pageCount).toBe(3);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).getWidth()).toBe(300);
    expect(loaded.getPage(0).getRotation().angle).toBe(90);
    expect(loaded.getPage(2).getWidth()).toBe(200);
  });
});
