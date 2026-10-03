import { Text, type TextVariant } from "@/components/ui/Text";

  const SAMPLE =
    "Research, insights, and the science behind building brands & websites.";

  const rows: { variant: TextVariant; spec: string; sample?: string }[] = [
    { variant: "display", spec: "Geist Semibold 76 / 90% / -4%" },
    { variant: "h1", spec: "Geist Semibold 38 / 95% / -4%" },
    { variant: "h2", spec: "Geist Semibold 24 / 110% / -3%" },
    { variant: "lead", spec: "Geist Regular 24 / 110% / -3%" },
    { variant: "body-semibold", spec: "Geist Semibold 16 / 130% / 0%" },
    { variant: "body-medium", spec: "Geist Medium 16 / 130% / 0%" },
    { variant: "body", spec: "Geist Regular 16 / 130% / 0%" },
    { variant: "small-semibold", spec: "Geist Semibold 14 / 130% / 0%" },
    { variant: "small", spec: "Geist Regular 14 / 130% / 0%" },
    {
      variant: "label",
      spec: "Geist Mono Regular 14 / 140% / -1%",
      sample: "Scroll to read more ↓",
    },
    { variant: "caption", spec: "Geist Semibold 13 / 100% / 0%" },
  ];

  export default function TypekitPage() {
    return (
      <main className="mx-auto w-full max-w-[1372px] px-4 py-16 md:px-8">
        <ul className="flex flex-col gap-16">
          {rows.map((row) => (
            <li
              key={row.variant}
              className="grid items-center gap-4 md:grid-cols-[1fr_3fr]"
            >
              <Text variant="label" className="text-muted">
                {row.spec}
              </Text>
              <Text variant={row.variant} as="p">
                {row.sample ?? SAMPLE}
              </Text>
            </li>
          ))}
        </ul>
      </main>
    );
  }
