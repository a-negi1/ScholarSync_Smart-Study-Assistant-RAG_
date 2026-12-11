export default function BrandMark({ className = "" }) {
  return (
    <img
      className={`brand-mark ${className}`.trim()}
      src="/fern-study.webp"
      width="36"
      height="40"
      alt=""
      aria-hidden="true"
    />
  );
}
