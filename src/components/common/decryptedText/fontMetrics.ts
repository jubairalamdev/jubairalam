type FontMetrics = {
  font: string;
  spacing: number;
};

/** Glyph advance widths per font, shared across every DecryptedText instance. */
export const memoryFonts = {
  advances: new Map<string, number>(),
  context: null as CanvasRenderingContext2D | null,
  read(node: HTMLElement): FontMetrics {
    const style = window.getComputedStyle(node);
    return {
      font: `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,
      spacing: parseFloat(style.letterSpacing) || 0,
    };
  },
  measure(font: string, glyph: string) {
    const key = `${font}|${glyph}`;
    const cached = memoryFonts.advances.get(key);
    if (cached !== undefined) return cached;
    memoryFonts.context ??= document.createElement('canvas').getContext('2d');
    if (!memoryFonts.context) return 0;
    memoryFonts.context.font = font;
    const width = memoryFonts.context.measureText(glyph).width;
    memoryFonts.advances.set(key, width);
    return width;
  },
};

export type { FontMetrics };
