import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Playground",
  description: "Playground for ui testing",
};

export default function page() {
  const colorScales = [
    {
      name: "Neutral",
      description: "Text, borders, backgrounds",
      colors: [
        { name: "neutral-50", class: "bg-neutral-50" },
        { name: "neutral-100", class: "bg-neutral-100" },
        { name: "neutral-200", class: "bg-neutral-200" },
        { name: "neutral-300", class: "bg-neutral-300" },
        { name: "neutral-400", class: "bg-neutral-400" },
        { name: "neutral-500", class: "bg-neutral-500" },
        { name: "neutral-600", class: "bg-neutral-600" },
        { name: "neutral-700", class: "bg-neutral-700" },
        { name: "neutral-800", class: "bg-neutral-800" },
        { name: "neutral-900", class: "bg-neutral-900" },
        { name: "neutral-950", class: "bg-neutral-950" },
      ],
    },
    {
      name: "Primary",
      description: "Main actions, links, focus states",
      colors: [
        { name: "primary-50", class: "bg-primary-50" },
        { name: "primary-100", class: "bg-primary-100" },
        { name: "primary-200", class: "bg-primary-200" },
        { name: "primary-300", class: "bg-primary-300" },
        { name: "primary-400", class: "bg-primary-400" },
        { name: "primary-500", class: "bg-primary-500" },
        { name: "primary-600", class: "bg-primary-600" },
        { name: "primary-700", class: "bg-primary-700" },
        { name: "primary-800", class: "bg-primary-800" },
        { name: "primary-900", class: "bg-primary-900" },
        { name: "primary-950", class: "bg-primary-950" },
      ],
    },
    {
      name: "Secondary",
      description: "Secondary actions, accents, highlights",
      colors: [
        { name: "secondary-50", class: "bg-secondary-50" },
        { name: "secondary-100", class: "bg-secondary-100" },
        { name: "secondary-200", class: "bg-secondary-200" },
        { name: "secondary-300", class: "bg-secondary-300" },
        { name: "secondary-400", class: "bg-secondary-400" },
        { name: "secondary-500", class: "bg-secondary-500" },
        { name: "secondary-600", class: "bg-secondary-600" },
        { name: "secondary-700", class: "bg-secondary-700" },
        { name: "secondary-800", class: "bg-secondary-800" },
        { name: "secondary-900", class: "bg-secondary-900" },
        { name: "secondary-950", class: "bg-secondary-950" },
      ],
    },
    {
      name: "Success",
      description: "Completed actions, confirmations",
      colors: [
        { name: "success-50", class: "bg-success-50" },
        { name: "success-100", class: "bg-success-100" },
        { name: "success-200", class: "bg-success-200" },
        { name: "success-300", class: "bg-success-300" },
        { name: "success-400", class: "bg-success-400" },
        { name: "success-500", class: "bg-success-500" },
        { name: "success-600", class: "bg-success-600" },
        { name: "success-700", class: "bg-success-700" },
        { name: "success-800", class: "bg-success-800" },
        { name: "success-900", class: "bg-success-900" },
      ],
    },
    {
      name: "Warning",
      description: "Caution, pending states",
      colors: [
        { name: "warning-50", class: "bg-warning-50" },
        { name: "warning-100", class: "bg-warning-100" },
        { name: "warning-200", class: "bg-warning-200" },
        { name: "warning-300", class: "bg-warning-300" },
        { name: "warning-400", class: "bg-warning-400" },
        { name: "warning-500", class: "bg-warning-500" },
        { name: "warning-600", class: "bg-warning-600" },
        { name: "warning-700", class: "bg-warning-700" },
        { name: "warning-800", class: "bg-warning-800" },
        { name: "warning-900", class: "bg-warning-900" },
      ],
    },
    {
      name: "Error",
      description: "Errors, destructive actions",
      colors: [
        { name: "error-50", class: "bg-error-50" },
        { name: "error-100", class: "bg-error-100" },
        { name: "error-200", class: "bg-error-200" },
        { name: "error-300", class: "bg-error-300" },
        { name: "error-400", class: "bg-error-400" },
        { name: "error-500", class: "bg-error-500" },
        { name: "error-600", class: "bg-error-600" },
        { name: "error-700", class: "bg-error-700" },
        { name: "error-800", class: "bg-error-800" },
        { name: "error-900", class: "bg-error-900" },
      ],
    },
    {
      name: "Info",
      description: "Informational messages",
      colors: [
        { name: "info-50", class: "bg-info-50" },
        { name: "info-100", class: "bg-info-100" },
        { name: "info-200", class: "bg-info-200" },
        { name: "info-300", class: "bg-info-300" },
        { name: "info-400", class: "bg-info-400" },
        { name: "info-500", class: "bg-info-500" },
        { name: "info-600", class: "bg-info-600" },
        { name: "info-700", class: "bg-info-700" },
        { name: "info-800", class: "bg-info-800" },
        { name: "info-900", class: "bg-info-900" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-3">Color Palette Reference</h1>
          <p className="text-lg text-muted-foreground">OKLCH-based color system</p>
        </div>

        {/* Semantic Tokens */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Semantic Tokens (Use These!)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <ColorToken name="background" description="Page background" />
            <ColorToken name="foreground" description="Primary text" />
            <ColorToken name="card" description="Card background" />
            <ColorToken name="card-foreground" description="Card text" />
            <ColorToken name="primary" description="Primary actions" />
            <ColorToken name="primary-foreground" description="Primary text" />
            <ColorToken name="secondary" description="Secondary actions" />
            <ColorToken name="secondary-foreground" description="Secondary text" />
            <ColorToken name="muted" description="Subtle backgrounds" />
            <ColorToken name="muted-foreground" description="Muted text" />
            <ColorToken name="destructive" description="Destructive actions" />
            <ColorToken name="destructive-foreground" description="Destructive text" />
            <ColorToken name="border" description="Border color" />
            <ColorToken name="input" description="Input borders" />
            <ColorToken name="ring" description="Focus rings" />
          </div>
        </section>

        {/* Color Scales */}
        {colorScales.map((scale) => (
          <section key={scale.name} className="mb-12">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-foreground mb-2">{scale.name}</h2>
              <p className="text-muted-foreground">{scale.description}</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {scale.colors.map((color) => (
                <div key={color.name} className="space-y-2">
                  <div
                    className={`${color.class} h-20 rounded-lg border border-border shadow-sm`}
                  />
                  <div className="text-sm font-mono text-foreground">{color.name}</div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function ColorToken({ name, description }: { name: string; description: string }) {
  return (
    <div className={`bg-${name} border border-border rounded-lg p-4`}>
      <div className="font-mono text-sm text-foreground mb-1">{name}</div>
      <div className="text-xs text-muted-foreground">{description}</div>
    </div>
  );
}
