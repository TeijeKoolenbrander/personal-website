export default function Home() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold">Teije Koolenbrander</h1>
        <p className="text-xl text-muted">Computer Engineer &amp; Ex-Swimmer</p>
        <p>
          This is the design-system foundation: a softened black-and-white
          palette, a single{" "}
          <a href="#main" className="text-accent underline">
            blue accent
          </a>{" "}
          used sparingly, and Times New Roman throughout — light and dark aware.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">Type scale</h2>
        <p className="text-sm text-muted">Small / meta text</p>
        <p className="text-base">Base body text</p>
        <p className="text-lg">Large text</p>
      </section>
    </div>
  );
}
