/**
 * Extract text from PDF file ArrayBuffer using pdfjs-dist
 */
export async function extractTextFromPDF(arrayBuffer) {
  try {
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
    if (pdfjsLib && pdfjsLib.GlobalWorkerOptions) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
        '../../node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs',
        import.meta.url
      ).href;
    }
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    let extractedText = '';

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const pageStrings = textContent.items.map(item => item.str);
      extractedText += pageStrings.join(' ') + '\n';
    }

    const trimmed = extractedText.trim();
    if (!trimmed || trimmed.length < 10) {
      return { success: false, text: null, error: "Could not extract text from this PDF." };
    }

    return { success: true, text: trimmed };
  } catch (err) {
    console.error('Error extracting text from PDF:', err);
    return { success: false, text: null, error: "Could not extract text from this PDF." };
  }
}

/**
 * Extract text from DOCX file ArrayBuffer using mammoth
 */
export async function extractTextFromDOCX(arrayBuffer) {
  try {
    const mammothModule = await import('mammoth');
    const mammoth = mammothModule.default || mammothModule;
    const mammothInput = (typeof Buffer !== 'undefined' && arrayBuffer instanceof ArrayBuffer)
      ? { buffer: Buffer.from(arrayBuffer) }
      : { arrayBuffer };
    const result = await mammoth.extractRawText(mammothInput);
    const text = result && result.value ? result.value.trim() : '';

    if (!text || text.length < 10) {
      return { success: false, text: null, error: "Could not extract text from this DOCX document." };
    }

    return { success: true, text };
  } catch (err) {
    console.error('Error extracting text from DOCX:', err);
    return { success: false, text: null, error: "Could not extract text from this DOCX document." };
  }
}

/**
 * Universal document text extractor handling PDF, DOCX, and TXT files
 */
export async function extractDocumentText(file) {
  if (!file) {
    return { success: false, text: null, error: "No file provided." };
  }

  const fileName = (file.name || '').toLowerCase();
  const maxSizeBytes = 5 * 1024 * 1024; // 5MB limit

  const isTxt = fileName.endsWith('.txt') || file.type === 'text/plain';
  const isPdf = fileName.endsWith('.pdf') || file.type === 'application/pdf';
  const isDocx = fileName.endsWith('.docx') || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

  if (!isTxt && !isPdf && !isDocx) {
    return { success: false, text: null, error: "Unsupported file format. Please upload a PDF, DOCX, or TXT file." };
  }

  if (file.size === 0) {
    return { success: false, text: null, error: "File is empty (0 bytes)." };
  }

  if (file.size > maxSizeBytes) {
    return { success: false, text: null, error: "File exceeds 5MB size limit. Please upload a smaller document." };
  }

  try {
    // 1. Text Files (.txt)
    if (isTxt) {
      const text = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result || '');
        reader.onerror = () => reject(new Error('Failed to read text file'));
        reader.readAsText(file);
      });

      const trimmed = text.trim();
      if (!trimmed) {
        return { success: false, text: null, error: "File is empty or contains no text." };
      }
      return { success: true, text: trimmed };
    }

    // 2. Binary Files (PDF / DOCX) -> Read as ArrayBuffer
    const arrayBuffer = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result);
      reader.onerror = () => reject(new Error('Failed to read file buffer'));
      reader.readAsArrayBuffer(file);
    });

    if (isPdf) {
      return await extractTextFromPDF(arrayBuffer);
    }

    if (isDocx) {
      return await extractTextFromDOCX(arrayBuffer);
    }

    return { success: false, text: null, error: "Unsupported file format. Please upload a PDF, DOCX, or TXT file." };
  } catch (err) {
    console.error('Document extraction error:', err);
    return { success: false, text: null, error: "Failed to process document file." };
  }
}
