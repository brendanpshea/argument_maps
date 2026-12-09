/** Escapes text for HTML (just what Markdown passes through: `&` and `<`). */
export const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** The inline Markdown a deck line may use outside real Markdown: **bold**, *italics* and `code`. */
export const inline = (t: string) =>
  esc(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
