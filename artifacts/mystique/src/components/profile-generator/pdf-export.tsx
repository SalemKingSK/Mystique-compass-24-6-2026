import React, { useState } from 'react';
import type { AstroInsightOutput, NumerologyData } from './types';

interface PdfExportButtonProps {
  insight: AstroInsightOutput;
  numerology: NumerologyData;
}

function addWrappedText(
  doc: any,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const lines: string[] = doc.splitTextToSize(text, maxWidth);
  lines.forEach((line: string) => {
    doc.text(line, x, y);
    y += lineHeight;
  });
  return y;
}

function drawHRule(doc: any, y: number, margin: number, pageW: number, color: number[]): number {
  doc.setDrawColor(color[0], color[1], color[2]);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageW - margin, y);
  return y + 4;
}

function sectionHeader(doc: any, label: string, y: number, margin: number, pageW: number): number {
  doc.setFillColor(30, 14, 72);
  doc.roundedRect(margin, y - 5, pageW - margin * 2, 11, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(212, 175, 55);
  doc.text(label.toUpperCase(), margin + 5, y + 2.5);
  return y + 12;
}

async function generatePdf(insight: AstroInsightOutput, numerology: NumerologyData) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentW = pageW - margin * 2;
  let y = 0;

  const VOID = [5, 1, 14] as [number, number, number];
  const GOLD = [212, 175, 55] as [number, number, number];
  const GOLD_DIM = [138, 111, 24] as [number, number, number];
  const SILVER = [168, 184, 208] as [number, number, number];
  const SILVER_DIM = [86, 104, 126] as [number, number, number];
  const PURPLE = [46, 22, 104] as [number, number, number];
  const WHITE = [230, 220, 255] as [number, number, number];

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function ensurePage(neededY: number) {
    if (neededY > pageH - 20) {
      doc.addPage();
      doc.setFillColor(VOID[0], VOID[1], VOID[2]);
      doc.rect(0, 0, pageW, pageH, 'F');
      y = 18;
    }
  }

  doc.setFillColor(VOID[0], VOID[1], VOID[2]);
  doc.rect(0, 0, pageW, pageH, 'F');

  const grad1 = doc.setFillColor(124, 58, 237);
  doc.setGState(doc.GState({ opacity: 0.12 }));
  doc.ellipse(40, 30, 70, 50, 'F');
  doc.setGState(doc.GState({ opacity: 1 }));

  y = 22;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(GOLD[0], GOLD[1], GOLD[2]);
  doc.text('MYSTIQUE COMPASS', pageW / 2, y, { align: 'center' });

  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(SILVER_DIM[0], SILVER_DIM[1], SILVER_DIM[2]);
  doc.text('C O S M I C   P R O F I L E   R E P O R T', pageW / 2, y, { align: 'center' });

  y += 5;
  drawHRule(doc, y, margin, pageW, GOLD_DIM);

  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(WHITE[0], WHITE[1], WHITE[2]);
  doc.text(insight.name, pageW / 2, y, { align: 'center' });

  y += 6;
  const bday = `${numerology.birthDay} ${monthNames[numerology.birthMonth - 1]} ${numerology.birthYear}`;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(SILVER[0], SILVER[1], SILVER[2]);
  doc.text(`Born  ${bday}   ·   ${insight.gender.charAt(0).toUpperCase() + insight.gender.slice(1)}`, pageW / 2, y, { align: 'center' });

  y += 3;
  drawHRule(doc, y, margin, pageW, GOLD_DIM);
  y += 6;

  y = sectionHeader(doc, '✦  Core Cosmic Numbers', y, margin, pageW);
  y += 2;

  const coreNumbers = [
    { label: 'Psychic Number', value: numerology.psycheNum, subtitle: numerology.psychicMeaning?.title || '' },
    { label: 'Destiny Number', value: numerology.destinyNum, subtitle: numerology.destinyMeaning?.title || '' },
    { label: 'Karmic Fate', value: numerology.karmicFateNum ?? '—', subtitle: numerology.karmicFateMeaning ? numerology.karmicFateMeaning.slice(0, 40) : '' },
    { label: 'Kua Number', value: numerology.kuaNum, subtitle: numerology.kuaAttributes?.element || '' },
  ];

  const chipW = (contentW - 6) / 4;
  coreNumbers.forEach((n, i) => {
    const cx = margin + i * (chipW + 2);
    doc.setFillColor(18, 8, 50);
    doc.roundedRect(cx, y, chipW, 22, 2, 2, 'F');
    doc.setDrawColor(GOLD_DIM[0], GOLD_DIM[1], GOLD_DIM[2]);
    doc.setLineWidth(0.25);
    doc.roundedRect(cx, y, chipW, 22, 2, 2, 'S');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(SILVER_DIM[0], SILVER_DIM[1], SILVER_DIM[2]);
    doc.text(n.label.toUpperCase(), cx + chipW / 2, y + 5, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.text(String(n.value), cx + chipW / 2, y + 14, { align: 'center' });

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(5.5);
    doc.setTextColor(SILVER[0], SILVER[1], SILVER[2]);
    const lines = doc.splitTextToSize(n.subtitle, chipW - 4);
    doc.text(lines[0] || '', cx + chipW / 2, y + 20, { align: 'center' });
  });

  y += 28;

  y = sectionHeader(doc, '✦  Astrology & Zodiac', y, margin, pageW);
  y += 2;

  const astroData = [
    ['Western Sign', insight.western_sign],
    ['Chinese Zodiac', insight.sign],
    ['Element', insight.element],
    ['New Astrology Sign', insight.new_astrology_sign],
  ];

  const halfW = (contentW - 4) / 2;
  astroData.forEach(([label, value], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const ax = margin + col * (halfW + 4);
    const ay = y + row * 12;

    doc.setFillColor(12, 5, 32);
    doc.roundedRect(ax, ay, halfW, 10, 1.5, 1.5, 'F');
    doc.setDrawColor(60, 32, 140);
    doc.setLineWidth(0.2);
    doc.roundedRect(ax, ay, halfW, 10, 1.5, 1.5, 'S');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(SILVER_DIM[0], SILVER_DIM[1], SILVER_DIM[2]);
    doc.text(label.toUpperCase(), ax + 4, ay + 4.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(WHITE[0], WHITE[1], WHITE[2]);
    doc.text(value || '—', ax + halfW - 4, ay + 6.5, { align: 'right' });
  });

  y += 26;

  if (numerology.psychicMeaning?.description) {
    ensurePage(y + 40);
    y = sectionHeader(doc, '✦  Psychic Number Meaning', y, margin, pageW);
    y += 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.text(numerology.psychicMeaning.title, margin + 3, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(SILVER[0], SILVER[1], SILVER[2]);
    y = addWrappedText(doc, numerology.psychicMeaning.description.slice(0, 500), margin + 3, y, contentW - 6, 4.5);
    y += 4;
  }

  if (numerology.destinyMeaning?.description) {
    ensurePage(y + 40);
    y = sectionHeader(doc, '✦  Destiny Number Meaning', y, margin, pageW);
    y += 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.text(numerology.destinyMeaning.title, margin + 3, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(SILVER[0], SILVER[1], SILVER[2]);
    y = addWrappedText(doc, numerology.destinyMeaning.description.slice(0, 500), margin + 3, y, contentW - 6, 4.5);
    y += 4;
  }

  ensurePage(y + 50);
  y = sectionHeader(doc, '✦  Lo Shu Grid', y, margin, pageW);
  y += 3;

  const cellSize = 14;
  const gridW = cellSize * 3;
  const gx = pageW / 2 - gridW / 2;

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const cx = gx + col * cellSize;
      const cy = y + row * cellSize;
      const val = numerology.loShuGrid?.[row]?.[col];
      const isEmpty = !val;

      doc.setFillColor(isEmpty ? 8 : 22, isEmpty ? 4 : 10, isEmpty ? 22 : 58);
      doc.roundedRect(cx, cy, cellSize - 1, cellSize - 1, 1.5, 1.5, 'F');
      doc.setDrawColor(isEmpty ? 30 : GOLD_DIM[0], isEmpty ? 12 : GOLD_DIM[1], isEmpty ? 60 : GOLD_DIM[2]);
      doc.setLineWidth(isEmpty ? 0.2 : 0.4);
      doc.roundedRect(cx, cy, cellSize - 1, cellSize - 1, 1.5, 1.5, 'S');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(isEmpty ? 7 : 10);
      doc.setTextColor(isEmpty ? 40 : GOLD[0], isEmpty ? 20 : GOLD[1], isEmpty ? 80 : GOLD[2]);
      doc.text(val || '·', cx + (cellSize - 1) / 2, cy + (cellSize - 1) / 2 + 1.5, { align: 'center' });
    }
  }
  y += gridW + 6;

  const kuaColors = numerology.kuaAttributes?.lucky_colours || [];
  if (kuaColors.length > 0) {
    ensurePage(y + 20);
    y = sectionHeader(doc, '✦  Kua Attributes', y, margin, pageW);
    y += 2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(SILVER[0], SILVER[1], SILVER[2]);
    if (numerology.kuaAttributes?.element) {
      doc.text(`Element: ${numerology.kuaAttributes.element}`, margin + 3, y);
      y += 5;
    }
    if (numerology.kuaAttributes?.season) {
      doc.text(`Season: ${numerology.kuaAttributes.season}`, margin + 3, y);
      y += 5;
    }
    if (kuaColors.length > 0) {
      doc.text(`Lucky Colours: ${kuaColors.join(', ')}`, margin + 3, y);
      y += 5;
    }
    const dirs = numerology.kuaAttributes?.directions || {};
    const dirKeys = Object.keys(dirs).slice(0, 4);
    if (dirKeys.length > 0) {
      doc.text(`Best Directions: ${dirKeys.map(k => `${k} (${dirs[k]})`).join(' · ')}`, margin + 3, y);
      y += 5;
    }
    y += 2;
  }

  const strengths = numerology.arrowsOfStrength || [];
  const weaknesses = numerology.arrowsOfWeakness || [];

  if (strengths.length > 0) {
    ensurePage(y + 30);
    y = sectionHeader(doc, '✦  Arrows of Strength', y, margin, pageW);
    y += 2;
    strengths.forEach(arrow => {
      ensurePage(y + 16);
      doc.setFillColor(12, 40, 28);
      doc.roundedRect(margin, y, contentW, 13, 1.5, 1.5, 'F');
      doc.setDrawColor(58, 120, 88);
      doc.setLineWidth(0.25);
      doc.roundedRect(margin, y, contentW, 13, 1.5, 1.5, 'S');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(77, 170, 120);
      doc.text(`${arrow.name}  [${arrow.numbers.join('-')}]`, margin + 4, y + 5.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(SILVER[0], SILVER[1], SILVER[2]);
      const desc = doc.splitTextToSize(arrow.description.slice(0, 200), contentW - 8);
      doc.text(desc[0] || '', margin + 4, y + 10);
      y += 16;
    });
  }

  if (weaknesses.length > 0) {
    ensurePage(y + 30);
    y = sectionHeader(doc, '✦  Arrows of Weakness', y, margin, pageW);
    y += 2;
    weaknesses.forEach(arrow => {
      ensurePage(y + 16);
      doc.setFillColor(40, 12, 20);
      doc.roundedRect(margin, y, contentW, 13, 1.5, 1.5, 'F');
      doc.setDrawColor(192, 58, 90);
      doc.setLineWidth(0.25);
      doc.roundedRect(margin, y, contentW, 13, 1.5, 1.5, 'S');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(192, 90, 120);
      doc.text(`${arrow.name}  [${arrow.numbers.join('-')}]`, margin + 4, y + 5.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(SILVER[0], SILVER[1], SILVER[2]);
      const desc = doc.splitTextToSize(arrow.description.slice(0, 200), contentW - 8);
      doc.text(desc[0] || '', margin + 4, y + 10);
      y += 16;
    });
  }

  const pyears = (numerology.personalYears || []).slice(0, 10);
  if (pyears.length > 0) {
    ensurePage(y + 40);
    y = sectionHeader(doc, '✦  Personal Year Forecast', y, margin, pageW);
    y += 2;

    const colW = (contentW - 2) / 5;
    pyears.forEach((py, i) => {
      ensurePage(y + 20);
      const col = i % 5;
      const row = Math.floor(i / 5);
      const px = margin + col * (colW + 0.5);
      const py2 = y + row * 24;

      const isCurrent = new Date().getFullYear() === py.year;
      doc.setFillColor(isCurrent ? 28 : 14, isCurrent ? 18 : 8, isCurrent ? 68 : 40);
      doc.roundedRect(px, py2, colW, 22, 1.5, 1.5, 'F');
      doc.setDrawColor(isCurrent ? GOLD[0] : GOLD_DIM[0], isCurrent ? GOLD[1] : GOLD_DIM[1], isCurrent ? GOLD[2] : GOLD_DIM[2]);
      doc.setLineWidth(isCurrent ? 0.45 : 0.2);
      doc.roundedRect(px, py2, colW, 22, 1.5, 1.5, 'S');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.5);
      doc.setTextColor(isCurrent ? GOLD[0] : SILVER_DIM[0], isCurrent ? GOLD[1] : SILVER_DIM[1], isCurrent ? GOLD[2] : SILVER_DIM[2]);
      doc.text(String(py.year), px + colW / 2, py2 + 5, { align: 'center' });

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(GOLD[0], GOLD[1], GOLD[2]);
      doc.text(String(py.pyn), px + colW / 2, py2 + 13, { align: 'center' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(5);
      doc.setTextColor(SILVER_DIM[0], SILVER_DIM[1], SILVER_DIM[2]);
      const mLines = doc.splitTextToSize(py.meaning.slice(0, 30), colW - 2);
      doc.text(mLines[0] || '', px + colW / 2, py2 + 19, { align: 'center' });
    });

    y += Math.ceil(pyears.length / 5) * 24 + 4;
  }

  if (insight.signData?.description) {
    ensurePage(y + 40);
    y = sectionHeader(doc, `✦  ${insight.sign} — Chinese Zodiac Profile`, y, margin, pageW);
    y += 2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(SILVER[0], SILVER[1], SILVER[2]);
    y = addWrappedText(doc, insight.signData.description.slice(0, 600), margin + 3, y, contentW - 6, 4.5);
    y += 4;
  }

  const totalPages = (doc.internal as any).getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(SILVER_DIM[0], SILVER_DIM[1], SILVER_DIM[2]);
    doc.text('Mystique Compass  ·  mystiquecompass.replit.app', pageW / 2, pageH - 8, { align: 'center' });
    doc.text(`Page ${p} of ${totalPages}`, pageW - margin, pageH - 8, { align: 'right' });
  }

  const safeName = insight.name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  doc.save(`mystique-${safeName}.pdf`);
}

export function PdfExportButton({ insight, numerology }: PdfExportButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      await generatePdf(insight, numerology);
    } catch (err) {
      console.error('PDF export failed', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={loading}
      title="Download PDF Report"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: loading
          ? 'rgba(138,111,24,0.15)'
          : 'linear-gradient(135deg, rgba(212,175,55,0.18), rgba(138,92,246,0.14))',
        border: '1px solid rgba(212,175,55,0.35)',
        borderRadius: '10px',
        padding: '8px 16px',
        color: loading ? 'rgba(212,175,55,0.5)' : '#d4af37',
        fontFamily: "'Cinzel', serif",
        fontSize: '0.6rem',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        cursor: loading ? 'wait' : 'pointer',
        transition: 'all 0.25s',
        boxShadow: loading ? 'none' : '0 2px 16px rgba(212,175,55,0.12)',
        whiteSpace: 'nowrap',
      }}
    >
      {loading ? (
        <>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}>
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
          Generating…
        </>
      ) : (
        <>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="12" y2="12" />
            <polyline points="9 15 12 18 15 15" />
          </svg>
          Save PDF
        </>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </button>
  );
}
