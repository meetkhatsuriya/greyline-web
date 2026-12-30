/** Graphite skeleton in theme: never a white flash between pages. */
export default function Loading() {
  return (
    <section aria-hidden className="bg-paper pt-40 pb-32">
      <div className="container-x">
        <div className="skeleton h-px w-40" />
        <div className="skeleton mt-10 h-16 w-3/4 max-w-2xl rounded-lg" />
        <div className="skeleton mt-4 h-16 w-1/2 max-w-xl rounded-lg" />
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="skeleton aspect-[4/3] rounded-[20px]" />
          <div className="skeleton aspect-[4/3] rounded-[20px]" />
          <div className="skeleton aspect-[4/3] rounded-[20px]" />
        </div>
      </div>
    </section>
  );
}
