export type SegmentBreakKind = 'word' | 'space' | 'newline' | 'punctuation';

export interface LayoutCursor {
  segmentIndex: number;
  graphemeIndex: number;
}

export interface PrepareOptions {
  whiteSpace?: 'normal' | 'pre-wrap';
}

export interface PreparedText {
  text: string;
  font: string;
  segments: string[];
  widths: number[];
  kinds: SegmentBreakKind[];
  options?: PrepareOptions;
}

export interface PreparedTextWithSegments extends PreparedText {}

export interface LayoutResult {
  lineCount: number;
  height: number;
}

export interface LayoutLine {
  text: string;
  width: number;
  start: LayoutCursor;
  end: LayoutCursor;
}

export interface LayoutLineRange {
  width: number;
  start: LayoutCursor;
  end: LayoutCursor;
}

export interface LayoutLinesResult {
  lineCount: number;
  height: number;
  lines: LayoutLine[];
}

// OffscreenCanvas / HTMLCanvasElement measurement context and caches
type MeasurableContext = {
  font: string;
  measureText: (text: string) => { width: number };
};

let canvasContext: MeasurableContext | null = null;
let lastAppliedFont = '';

const MAX_GLYPH_CACHE_SIZE = 4000;
const MAX_PREPARED_CACHE_SIZE = 500;

const glyphCache = new Map<string, number>();
const preparedCache = new Map<string, PreparedText>();

function getCanvasContext(): MeasurableContext {
  if (canvasContext) return canvasContext;

  if (typeof OffscreenCanvas !== 'undefined') {
    try {
      const offscreen = new OffscreenCanvas(1, 1);
      const ctx = offscreen.getContext('2d');
      if (ctx) {
        canvasContext = ctx;
        return canvasContext;
      }
    } catch {
      // Fallback to DOM canvas below
    }
  }

  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      canvasContext = ctx;
      return canvasContext;
    }
  }

  canvasContext = {
    font: '',
    measureText: (text: string) => ({ width: text.length * 7.2 }),
  };
  return canvasContext;
}

export function clearCache(): void {
  glyphCache.clear();
  preparedCache.clear();
  lastAppliedFont = '';
}

function tokenize(
  rawText: string,
  whiteSpace: 'normal' | 'pre-wrap' = 'normal'
): { segments: string[]; kinds: SegmentBreakKind[] } {
  const text =
    whiteSpace === 'normal'
      ? rawText.replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim()
      : rawText;

  if (!text) {
    return { segments: [], kinds: [] };
  }

  const segments: string[] = [];
  const kinds: SegmentBreakKind[] = [];

  // Group 1: Explicit line breaks (\r\n, \n, \r)
  // Group 2: Horizontal whitespace (spaces/tabs without swallowing newlines)
  // Group 3: Word chunks keeping trailing punctuation attached, breaking naturally after hyphens/slashes
  const regex = /(\r\n|\n|\r)|([^\S\r\n]+)|([^\s-/]+[-/]?|[-/]+)/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const token = match[0];
    if (match[1]) {
      segments.push(token);
      kinds.push('newline');
    } else if (match[2]) {
      segments.push(token);
      kinds.push('space');
    } else {
      segments.push(token);
      kinds.push('word');
    }
  }

  return { segments, kinds };
}

function measureSegment(segment: string, font: string): number {
  if (segment === '\n' || segment === '\r\n' || segment === '\r') {
    return 0;
  }

  const cacheKey = `${font}\0${segment}`;
  const cached = glyphCache.get(cacheKey);
  if (cached !== undefined) {
    return cached;
  }

  const ctx = getCanvasContext();
  if (lastAppliedFont !== font) {
    ctx.font = font;
    lastAppliedFont = font;
  }

  const width = ctx.measureText(segment).width;

  if (glyphCache.size >= MAX_GLYPH_CACHE_SIZE) {
    const firstKey = glyphCache.keys().next().value;
    if (firstKey !== undefined) glyphCache.delete(firstKey);
  }
  glyphCache.set(cacheKey, width);

  return width;
}

export function prepare(
  text: string,
  font: string,
  options?: PrepareOptions
): PreparedText {
  const whiteSpace = options?.whiteSpace ?? 'normal';
  const prepKey = `${whiteSpace}\0${font}\0${text}`;
  const cached = preparedCache.get(prepKey);
  if (cached) {
    return cached;
  }

  const { segments, kinds } = tokenize(text, whiteSpace);
  const widths = new Array<number>(segments.length);
  for (let i = 0; i < segments.length; i++) {
    widths[i] = measureSegment(segments[i], font);
  }

  const result: PreparedText = {
    text,
    font,
    segments,
    widths,
    kinds,
    options: { whiteSpace },
  };

  if (preparedCache.size >= MAX_PREPARED_CACHE_SIZE) {
    const firstKey = preparedCache.keys().next().value;
    if (firstKey !== undefined) preparedCache.delete(firstKey);
  }
  preparedCache.set(prepKey, result);

  return result;
}

export function prepareWithSegments(
  text: string,
  font: string,
  options?: PrepareOptions
): PreparedTextWithSegments {
  return prepare(text, font, options);
}

export function layout(
  prepared: PreparedText,
  maxWidth: number,
  lineHeight: number
): LayoutResult {
  const { segments, widths, kinds } = prepared;
  if (segments.length === 0 || maxWidth <= 0) {
    return { lineCount: 0, height: 0 };
  }

  let lineCount = 1;
  let currentWidth = 0;

  for (let i = 0; i < segments.length; i++) {
    const kind = kinds[i];
    const segmentWidth = widths[i];

    if (kind === 'newline') {
      lineCount++;
      currentWidth = 0;
      continue;
    }

    if (kind === 'space') {
      // Leading spaces at the start of a wrapped line are collapsed in CSS
      if (currentWidth === 0) continue;
      if (currentWidth + segmentWidth > maxWidth) {
        lineCount++;
        currentWidth = 0;
      } else {
        currentWidth += segmentWidth;
      }
      continue;
    }

    // Word segment
    if (currentWidth === 0) {
      if (segmentWidth > maxWidth) {
        const extraLines = Math.ceil(segmentWidth / maxWidth) - 1;
        lineCount += extraLines;
        currentWidth = segmentWidth % maxWidth || maxWidth;
      } else {
        currentWidth = segmentWidth;
      }
    } else if (currentWidth + segmentWidth > maxWidth) {
      lineCount++;
      if (segmentWidth > maxWidth) {
        const extraLines = Math.ceil(segmentWidth / maxWidth) - 1;
        lineCount += extraLines;
        currentWidth = segmentWidth % maxWidth || maxWidth;
      } else {
        currentWidth = segmentWidth;
      }
    } else {
      currentWidth += segmentWidth;
    }
  }

  return {
    lineCount,
    height: lineCount * lineHeight,
  };
}

export function layoutWithLines(
  prepared: PreparedTextWithSegments,
  maxWidth: number,
  lineHeight: number
): LayoutLinesResult {
  const { segments, widths, kinds } = prepared;
  if (segments.length === 0 || maxWidth <= 0) {
    return { lineCount: 0, height: 0, lines: [] };
  }

  const lines: LayoutLine[] = [];
  let currentWidth = 0;
  let currentLineSegments: string[] = [];
  let startCursor: LayoutCursor = { segmentIndex: 0, graphemeIndex: 0 };

  const finishLine = (endSegIdx: number) => {
    lines.push({
      text: currentLineSegments.join(''),
      width: currentWidth,
      start: { ...startCursor },
      end: { segmentIndex: endSegIdx, graphemeIndex: 0 },
    });
  };

  for (let i = 0; i < segments.length; i++) {
    const kind = kinds[i];
    const segment = segments[i];
    const segmentWidth = widths[i];

    if (kind === 'newline') {
      finishLine(i);
      currentWidth = 0;
      currentLineSegments = [];
      startCursor = { segmentIndex: i + 1, graphemeIndex: 0 };
      continue;
    }

    if (kind === 'space' && currentWidth === 0) {
      startCursor = { segmentIndex: i + 1, graphemeIndex: 0 };
      continue;
    }

    if (currentWidth + segmentWidth > maxWidth && currentWidth > 0) {
      finishLine(i);
      if (kind === 'space') {
        currentWidth = 0;
        currentLineSegments = [];
        startCursor = { segmentIndex: i + 1, graphemeIndex: 0 };
      } else {
        currentWidth = segmentWidth;
        currentLineSegments = [segment];
        startCursor = { segmentIndex: i, graphemeIndex: 0 };
      }
    } else {
      currentWidth += segmentWidth;
      currentLineSegments.push(segment);
    }
  }

  if (currentLineSegments.length > 0 || lines.length === 0) {
    finishLine(segments.length);
  }

  return {
    lineCount: lines.length,
    height: lines.length * lineHeight,
    lines,
  };
}
