import { parseItalicSegments } from '../utils/richText';

interface RichTextProps {
  text: string;
}

export function RichText({ text }: RichTextProps) {
  const segments = parseItalicSegments(text);

  return (
    <>
      {segments.map((segment, index) =>
        segment.italic ? (
          <em key={index} className="italic">
            {segment.text}
          </em>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}
