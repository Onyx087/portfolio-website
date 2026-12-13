export default function SlideShell({ id, pageNum, children, className = '' }) {
  return (
    <section
      id={id}
      className={`slide-card relative rounded-2xl overflow-hidden p-6 sm:p-10 lg:p-12 ${className}`}
    >
      {pageNum && (
        <span className="font-mono-tech text-xs font-medium text-[var(--ink-subtle)] absolute top-5 right-6 sm:top-7 sm:right-8 select-none">
          {pageNum}
        </span>
      )}
      {children}
    </section>
  );
}
