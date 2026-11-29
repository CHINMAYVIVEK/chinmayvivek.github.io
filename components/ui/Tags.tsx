export function Tags({ items, label = "Technologies" }: { items: readonly string[]; label?: string }) {
  return <ul className="tag-group" aria-label={label}>{items.map((item) => <li className="tag" key={item}>{item}</li>)}</ul>;
}
