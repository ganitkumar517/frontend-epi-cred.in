// utils/contentHelpers.ts
export function generateUniqueIdsForHeadings(content: string): string {
  // Create a DOM parser to work with the content as an HTML document
  const parser = new DOMParser();
  const doc = parser.parseFromString(content, "text/html");

  // Keep track of used IDs to ensure uniqueness
  const usedIds: Record<string, number> = {};

  // Helper function to slugify heading text
  const slugify = (text: string): string => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric characters with hyphens
      .replace(/(^-|-$)/g, '') // Remove leading/trailing hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with a single hyphen
  };

  // Find all headings in the content
  const headings = doc.querySelectorAll("h1, h2, h3, h4, h5, h6");

  headings.forEach((heading) => {
    const text = heading.textContent?.trim() || '';
    let baseId = slugify(text) || 'heading'; // Fallback to 'heading' if text is empty
    let uniqueId = baseId;
    let counter = usedIds[baseId] || 0;

    // Ensure the ID is unique by appending a counter if necessary
    while (usedIds[uniqueId]) {
      counter++;
      uniqueId = `${baseId}-${counter}`;
    }

    usedIds[baseId] = counter + 1;
    heading.id = uniqueId;
  });

  // Apply text-align: justify to paragraphs and list items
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