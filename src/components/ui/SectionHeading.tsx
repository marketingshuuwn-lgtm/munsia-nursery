interface SectionHeadingProps {
  kicker?: string;
  title: string;
  lead?: string;
  align?: "start" | "center";
  dark?: boolean;
  titleId?: string;
}

/**
 * Standard section heading: kicker + h2 + lead paragraph.
 * The `dark` variant is used on the deep-baltic sections.
 */
export function SectionHeading({
  kicker,
  title,
  lead,
  align = "start",
  dark = false,
  titleId,
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-8 flex max-w-[62ch] flex-col gap-2 ${
        align === "center" ? "mx-auto items-center text-center" : ""
      }`}
    >
      {kicker ? (
        <span
          className={`text-[15px] font-semibold ${
            dark ? "text-mint-soft" : "text-teal-deep"
          }`}
        >
          {kicker}
        </span>
      ) : null}
      <h2
        id={titleId}
        className={`m-0 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.3] ${
          dark ? "text-white" : "text-baltic"
        }`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`m-0 text-[17px] ${
            dark ? "text-on-dark" : "text-ink-soft"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
