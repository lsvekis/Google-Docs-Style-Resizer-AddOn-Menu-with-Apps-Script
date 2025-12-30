/**
 * Google Docs Style Resizer
 * Adds a menu + sidebar to resize Normal text + Title/Subtitle + Heading 1–6 across a doc.
 */

function onOpen() {
  DocumentApp.getUi()
    .createMenu('Style Resizer')
    .addItem('Open Style Resizer', 'showStyleResizerSidebar')
    .addSeparator()
    .addItem('Quick: Normal text = 12', 'quickSetNormal12')
    .addToUi();
}

function showStyleResizerSidebar() {
  const html = HtmlService.createHtmlOutputFromFile('Sidebar')
    .setTitle('Style Resizer');
  DocumentApp.getUi().showSidebar(html);
}

function quickSetNormal12() {
  applyStyleSizes({ NORMAL: 12 }, false);
}

/**
 * Applies sizes across the doc based on paragraph heading type.
 *
 * @param {Object} sizeMap e.g. {NORMAL:12, HEADING1:20, TITLE:28, SUBTITLE:16}
 * @param {boolean} includeHeadersFooters whether to apply changes to header/footer too
 */
function applyStyleSizes(sizeMap, includeHeadersFooters) {
  const doc = DocumentApp.getActiveDocument();

  // Validate input sizes (basic safety)
  const cleaned = {};
  Object.keys(sizeMap || {}).forEach(k => {
    const n = Number(sizeMap[k]);
    if (Number.isFinite(n) && n >= 6 && n <= 96) cleaned[k] = n;
  });

  // Apply to body
  walkAndResize_(doc.getBody(), cleaned);

  // Optionally apply to header/footer (if they exist)
  if (includeHeadersFooters) {
    const header = doc.getHeader();
    const footer = doc.getFooter();
    if (header) walkAndResize_(header, cleaned);
    if (footer) walkAndResize_(footer, cleaned);
  }
}

function walkAndResize_(container, sizeMap) {
  if (!container || !container.getNumChildren) return;

  for (let i = 0; i < container.getNumChildren(); i++) {
    const child = container.getChild(i);
    const t = child.getType();

    if (t === DocumentApp.ElementType.PARAGRAPH) {
      resizeParagraph_(child.asParagraph(), sizeMap);
      continue;
    }

    if (t === DocumentApp.ElementType.LIST_ITEM) {
      resizeListItem_(child.asListItem(), sizeMap);
      continue;
    }

    if (t === DocumentApp.ElementType.TABLE) {
      const table = child.asTable();
      for (let r = 0; r < table.getNumRows(); r++) {
        const row = table.getRow(r);
        for (let c = 0; c < row.getNumCells(); c++) {
          walkAndResize_(row.getCell(c), sizeMap);
        }
      }
      continue;
    }

    if (child.getNumChildren) {
      walkAndResize_(child, sizeMap);
    }
  }
}

function resizeParagraph_(paragraph, sizeMap) {
  const heading = paragraph.getHeading(); // DocumentApp.ParagraphHeading
  const key = headingKey_(heading);
  const size = sizeMap[key];

  if (!size) return;

  const text = paragraph.editAsText();
  if (text) text.setFontSize(size);
}

function resizeListItem_(listItem, sizeMap) {
  const heading = listItem.getHeading();
  const key = headingKey_(heading);
  const size = sizeMap[key] || sizeMap.NORMAL; // fallback to NORMAL for lists

  if (!size) return;

  const text = listItem.editAsText();
  if (text) text.setFontSize(size);
}

function headingKey_(headingEnum) {
  switch (headingEnum) {
    case DocumentApp.ParagraphHeading.TITLE: return 'TITLE';
    case DocumentApp.ParagraphHeading.SUBTITLE: return 'SUBTITLE';
    case DocumentApp.ParagraphHeading.HEADING1: return 'HEADING1';
    case DocumentApp.ParagraphHeading.HEADING2: return 'HEADING2';
    case DocumentApp.ParagraphHeading.HEADING3: return 'HEADING3';
    case DocumentApp.ParagraphHeading.HEADING4: return 'HEADING4';
    case DocumentApp.ParagraphHeading.HEADING5: return 'HEADING5';
    case DocumentApp.ParagraphHeading.HEADING6: return 'HEADING6';
    case DocumentApp.ParagraphHeading.NORMAL:
    default: return 'NORMAL';
  }
}
