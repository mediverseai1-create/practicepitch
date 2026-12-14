export default function Logo({ size = 22 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2 font-sans tracking-tight" style={{ fontSize: size }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M2 2h20v15H11l-6 5v-5H2z" /><path d="M9 6l8 3.5L9 13z" fill="#202020" />
      </svg>
      PracticePitch
    </span>
  );
}
