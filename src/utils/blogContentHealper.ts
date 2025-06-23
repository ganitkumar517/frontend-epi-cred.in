// utils/contentHelpers.ts
export function generateUniqueIdsForHeadings(content: string): string {
  // Create a DOM parser to work with the content as an HTML document
  const parser = new DOMParser();
  const doc = parser.parseFromString(content, "text/html");

  // Keep track of heading counts to generate unique IDs
  const headingCounts: Record<string, number> = {};

  // Find all headings in the content
  const headings = doc.querySelectorAll("h1, h2, h3, h4, h5, h6");

  headings.forEach((heading) => {
    const tagName = heading.tagName.toLowerCase();
    if (!headingCounts[tagName]) {
      headingCounts[tagName] = 0;
    }

    headingCounts[tagName] += 1;

    // Generate a unique ID based on the tag name and count
    const id = `${tagName}-${headingCounts[tagName]}`;
    heading.id = id;
  });

  const paragraphs = doc.querySelectorAll("p, li");
  paragraphs.forEach((p) => {
    const existingStyle = p.getAttribute("style") || "";
    if (!existingStyle.includes("text-align")) {
      p.setAttribute("style", `${existingStyle}; text-align: justify;`.trim());
    }
  });
  // Return the modified HTML as a string
  return doc.body.innerHTML;
}
