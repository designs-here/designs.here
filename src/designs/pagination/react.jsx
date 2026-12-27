import "./pagination.css";

export function Pagination({ pages, page, onChange }) {
  const key = (event) => {
    const next = { ArrowRight: "nextElementSibling", ArrowLeft: "previousElementSibling" }[event.key];
    const button = next && event.target[next];
    button?.focus();
    button?.click();
  };
  return (
    <nav className="dh-pages" aria-label="Pages" onKeyDown={key}>
      {Array.from({ length: pages }, (_, n) => n + 1).map((number) => (
        <button key={number} type="button" aria-current={number === page ? "page" : undefined} onClick={() => onChange(number)}>
          {number}
        </button>
      ))}
    </nav>
  );
}
