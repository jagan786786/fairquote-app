const facts = [
  {
    figure: "1 number",
    title: "is all most showrooms give you",
    detail:
      "An “on-road price” with insurance, accessories and handling fees bundled in, so you can’t see which parts are negotiable.",
  },
  {
    figure: "City-level",
    title: "is as close as aggregators get",
    detail:
      "Price sites show one figure per city. Two showrooms in the same city can quote very different totals for the same car.",
  },
  {
    figure: "₹0",
    title: "is the fair price of a handling fee",
    detail:
      "Some charges on a proforma aren’t required by law at all. You can ask for them to be removed if you know which ones.",
  },
];

export function Problem() {
  return (
    <section aria-labelledby="problem" className="border-t border-ink/15 py-16">
      <h2 id="problem" className="font-display max-w-2xl text-3xl leading-tight sm:text-4xl">
        Why car quotes are hard to check
      </h2>
      <ul className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {facts.map((fact) => (
          <li key={fact.figure}>
            <p className="font-display text-4xl leading-none text-primary">{fact.figure}</p>
            <h3 className="mt-3 text-lg font-bold">{fact.title}</h3>
            <p className="mt-2 leading-7 text-muted-foreground">{fact.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
