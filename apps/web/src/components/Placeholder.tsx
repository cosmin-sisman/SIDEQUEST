/** Stands in for a screen until its slice fills the route file. */
export function Placeholder({ title, slice, detail }: { title: string; slice: string; detail?: string }) {
  return (
    <section className="placeholder" aria-labelledby="placeholder-title">
      <p className="Label placeholder__eyebrow">{slice} slice</p>
      <h1 id="placeholder-title" className="Title-M">
        {title}
      </h1>
      {detail && <p className="Body-S placeholder__detail">{detail}</p>}
    </section>
  )
}
