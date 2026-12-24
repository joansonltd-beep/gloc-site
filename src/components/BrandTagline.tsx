export default function BrandTagline({ intro = false }: { intro?: boolean }) {
  return <span className={`brand-tagline${intro ? " brand-tagline-intro" : ""}`}>
    Your Financial Future in <span className="brand-focus">Focus</span><sup>™</sup>
  </span>;
}
