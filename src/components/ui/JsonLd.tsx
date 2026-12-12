interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Renders one or more JSON-LD structured data blocks.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Structured data is generated from trusted typed content only.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
