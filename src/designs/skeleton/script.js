// All a card needs is `data-loading` while it waits, and to lose it when it is ready. This only shows that,
// going back and forth, for a card with `data-demo`.
export function skeletonDemo(card) {
  let timer = 0;
  const turn = () => {
    const loading = card.toggleAttribute("data-loading");
    timer = setTimeout(turn, loading ? 2600 : 4200);
  };
  timer = setTimeout(turn, 2600);
  return () => clearTimeout(timer);
}
