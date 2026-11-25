import clsx from "clsx";
import { Fragment } from "react";
import { Container } from "./Container";
import type { LegalDocument, RichText } from "@/data/legal";

function Rich({ text }: { text: RichText }) {
  if (typeof text === "string") return text;
  return text.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <a key={i} href={part.href}>
        {part.label}
      </a>
    ),
  );
}

type LegalContentProps = {
  document: LegalDocument;
  /** Space around the text block and under the main heading differ slightly between the original pages. */
  className?: string;
  headingClassName?: string;
};

/** Plain text page: big heading, then section headings and paragraphs (privacy, refund, terms). */
export function LegalContent({ document, className = "my-12", headingClassName = "mb-4" }: LegalContentProps) {
  return (
    <Container className={className}>
      <h1 className={clsx("text-[calc(1.325rem+0.9vw)] xl:text-[2rem]", headingClassName)}>{document.heading}</h1>
      {document.blocks.map((block, i) =>
        block.type === "heading" ? (
          <h2 key={i} className="text-[1.25rem]">
            <Rich text={block.text} />
          </h2>
        ) : (
          <p key={i} className={clsx(block.spaced && "mb-6")}>
            <Rich text={block.text} />
          </p>
        ),
      )}
    </Container>
  );
}
