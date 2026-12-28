export function moveItem<T>(items: readonly T[], index: number, target: number): T[] {
  if (
    index < 0 ||
    target < 0 ||
    index >= items.length ||
    target >= items.length ||
    index === target
  ) {
    return [...items];
  }

  const reordered = [...items];
  const [item] = reordered.splice(index, 1);

  if (item === undefined) {
    return [...items];
  }

  reordered.splice(target, 0, item);
  return reordered;
}
