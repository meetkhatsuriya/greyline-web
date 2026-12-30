import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="theme-dark grain relative flex min-h-[80svh] items-end overflow-hidden bg-paper text-ink">
      <div className="container-x pb-20 pt-40">
        <p className="flex items-center gap-4 text-stone"><span aria-hidden className="h-px w-10 bg-line" /><span className="eyebrow">404</span></p>
        <h1 className="font-display mt-6 text-display-lg leading-[0.95]">This page took<br /><span className="italic text-ash">a different line.</span></h1>
        <p className="mono-note mt-8 max-w-[480px]">The page you are looking for has moved or never existed. Start again from home, or browse the six departments.</p>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href="/" variant="light">Back to home</Button>
          <Button href="/services" variant="outline-light">Our services</Button>
        </div>
      </div>
    </section>
  );
}
