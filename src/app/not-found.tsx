import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="theme-dark grain relative flex min-h-[80svh] items-end overflow-hidden bg-paper text-ink">
      <div className="container-x pb-20 pt-40">
        <p className="eyebrow text-stone">404</p>
        <h1 className="font-display mt-6 text-display-lg leading-[0.95]">This page took<br /><span className="italic text-ash">a different line.</span></h1>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href="/" variant="light">Back to home</Button>
          <Button href="/services" variant="outline-light">Our services</Button>
        </div>
      </div>
    </section>
  );
}
