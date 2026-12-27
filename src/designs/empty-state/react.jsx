import "./empty-state.css";

export function EmptyState({ title, children, action, onAction }) {
  return (
    <div className="dh-nothing">
      <div aria-hidden="true">
        <i />
        <i />
        <i><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12" /></svg></i>
      </div>
      <h3>{title}</h3>
      <p>{children}</p>
      <button type="button" onClick={onAction}>{action}</button>
    </div>
  );
}
