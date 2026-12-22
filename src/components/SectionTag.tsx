interface SectionTagProps {
  index: string;
  label: string;
}

export function SectionTag({ index, label }: SectionTagProps) {
  return (
    <p class="section-tag">
      <span class="section-tag__index">{index}</span>
      <span class="section-tag__line" aria-hidden="true" />
      <span class="section-tag__label">{label}</span>
    </p>
  );
}
