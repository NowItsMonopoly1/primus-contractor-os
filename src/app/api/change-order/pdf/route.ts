import { NextResponse } from 'next/server';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

interface LineItem {
  description: string;
  labor_hours?: number;
  materials?: string[];
  notes?: string;
}

interface DraftPayload {
  summary: string;
  line_items: LineItem[];
  original_notes: string;
}

interface Draft {
  id: string;
  projectId?: string | null;
  createdAt: string;
  payload: DraftPayload;
}

export async function POST(request: Request) {
  try {
    const { draft }: { draft: Draft } = await request.json();

    if (!draft || !draft.payload) {
      return NextResponse.json({ error: 'Invalid draft data' }, { status: 400 });
    }

    const pdfBytes = await generateChangeOrderPDF(draft);

    return new Response(new Uint8Array(pdfBytes), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="change-order-${draft.id.substring(0, 8)}.pdf"`,
      },
    });
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    );
  }
}

async function generateChangeOrderPDF(draft: Draft): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([612, 792]); // Letter size
  const { width, height } = page.getSize();

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let yPos = height - 50;

  // Header
  page.drawText('CHANGE ORDER', {
    x: 50,
    y: yPos,
    size: 20,
    font: fontBold,
    color: rgb(0, 0, 0),
  });

  yPos -= 40;

  // Contractor info
  page.drawText('Contractor: Primus Contractor Services', {
    x: 50,
    y: yPos,
    size: 11,
    font,
  });

  yPos -= 20;

  // Project ID
  if (draft.projectId) {
    page.drawText(`Project ID: ${draft.projectId}`, {
      x: 50,
      y: yPos,
      size: 11,
      font,
    });
    yPos -= 20;
  }

  // Change Order ID
  page.drawText(`Change Order #: CO-${draft.id.substring(0, 8)}`, {
    x: 50,
    y: yPos,
    size: 11,
    font,
  });

  yPos -= 20;

  // Date
  const date = new Date(draft.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  page.drawText(`Date: ${date}`, {
    x: 50,
    y: yPos,
    size: 11,
    font,
  });

  yPos -= 40;

  // Summary section
  page.drawText('SCOPE SUMMARY:', {
    x: 50,
    y: yPos,
    size: 12,
    font: fontBold,
  });

  yPos -= 20;

  const summaryText = wrapText(draft.payload.summary, 80);
  for (const line of summaryText) {
    page.drawText(line, {
      x: 50,
      y: yPos,
      size: 10,
      font,
    });
    yPos -= 15;
  }

  yPos -= 20;

  // Line items
  page.drawText('LINE ITEMS:', {
    x: 50,
    y: yPos,
    size: 12,
    font: fontBold,
  });

  yPos -= 25;

  draft.payload.line_items.forEach((item, index) => {
    // Item number and description
    const itemText = `${index + 1}. ${item.description}`;
    page.drawText(itemText, {
      x: 60,
      y: yPos,
      size: 10,
      font,
    });

    yPos -= 15;

    // Labor hours
    if (item.labor_hours !== undefined) {
      page.drawText(`   Labor: ${item.labor_hours.toFixed(1)} hours`, {
        x: 75,
        y: yPos,
        size: 9,
        font,
        color: rgb(0.3, 0.3, 0.3),
      });
      yPos -= 12;
    }

    // Materials
    if (item.materials && item.materials.length > 0) {
      page.drawText(`   Materials: ${item.materials.join(', ')}`, {
        x: 75,
        y: yPos,
        size: 9,
        font,
        color: rgb(0.3, 0.3, 0.3),
      });
      yPos -= 12;
    }

    yPos -= 10;

    // Check if we need a new page
    if (yPos < 150) {
      const newPage = pdfDoc.addPage([612, 792]);
      yPos = height - 50;
    }
  });

  yPos -= 30;

  // Signature section
  page.drawLine({
    start: { x: 50, y: yPos },
    end: { x: width - 50, y: yPos },
    thickness: 1,
    color: rgb(0.8, 0.8, 0.8),
  });

  yPos -= 30;

  page.drawText('APPROVALS:', {
    x: 50,
    y: yPos,
    size: 12,
    font: fontBold,
  });

  yPos -= 30;

  // Contractor signature line
  page.drawText('Contractor Signature: _________________________________', {
    x: 50,
    y: yPos,
    size: 10,
    font,
  });

  page.drawText('Date: ______________', {
    x: 400,
    y: yPos,
    size: 10,
    font,
  });

  yPos -= 40;

  // GC signature line
  page.drawText('GC / Owner Signature: _________________________________', {
    x: 50,
    y: yPos,
    size: 10,
    font,
  });

  page.drawText('Date: ______________', {
    x: 400,
    y: yPos,
    size: 10,
    font,
  });

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

function wrapText(text: string, maxLength: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    if ((currentLine + word).length > maxLength) {
      if (currentLine) lines.push(currentLine.trim());
      currentLine = word + ' ';
    } else {
      currentLine += word + ' ';
    }
  }

  if (currentLine) lines.push(currentLine.trim());
  return lines;
}
