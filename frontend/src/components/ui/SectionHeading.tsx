interface SectionHeadingProps {
  label?: string
  title: string
  description?: string
  align?: "center" | "left"
}

export function SectionHeading({ label, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center mb-14" : "mb-10"}>
      {label && <span className="text-gold-600 font-semibold text-sm tracking-widest uppercase">{label}</span>}
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-600 mt-3">{title}</h2>
      {description && <p className="text-navy-400 mt-3 max-w-2xl mx-auto">{description}</p>}
    </div>
  )
}