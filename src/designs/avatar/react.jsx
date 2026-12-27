import "./avatar.css";

/** `people` is a list of { name, photo }. `more` is how many there are besides them. */
export function AvatarGroup({ people, more = 0 }) {
  return (
    <ul className="dh-friends">
      {people.map(({ name, photo }) => (
        <li key={name} tabIndex={0}>
          <img src={photo} alt="" />
          <span>{name}</span>
        </li>
      ))}
      {more > 0 && (
        <li tabIndex={0} className="dh-friends-more">
          <b>+{more}</b>
          <span>{more} more</span>
        </li>
      )}
    </ul>
  );
}
