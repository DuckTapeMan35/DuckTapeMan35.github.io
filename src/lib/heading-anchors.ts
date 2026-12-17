const HEADING = /<h([1-6])([^>]*\sid="([^"]+)"[^>]*)>([\s\S]*?)<\/h\1>/g;

function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/"/g, '&quot;');
}

export function addHeadingAnchors(html: string): string {
  return html.replace(HEADING, (_match, level, attrs, id, inner) => {
    const label = `Link to section: ${plainText(inner)}`;
    return (
      `<h${level}${attrs}>${inner}` +
      `<a class="heading-anchor" href="#${id}" aria-label="${label}">#</a>` +
      `</h${level}>`
    );
  });
}
