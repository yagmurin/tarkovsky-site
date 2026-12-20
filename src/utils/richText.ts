export interface TextSegment {
  text: string;
  italic: boolean;
}

export function parseItalicSegments(input: string): TextSegment[] {
  if (!input) {
    return [];
  }

  const segments: TextSegment[] = [];
  const regex = /\*([^*]+)\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(input);

  while (match !== null) {
    if (match.index > lastIndex) {
      segments.push({
        text: input.slice(lastIndex, match.index),
        italic: false,
      });
    }
    segments.push({
      text: match[1],
      italic: true,
    });
    lastIndex = match.index + match[0].length;
    match = regex.exec(input);
  }

  if (lastIndex < input.length) {
    segments.push({
      text: input.slice(lastIndex),
      italic: false,
    });
  }

  return segments;
}
