/** „2026-12-23“ aus dem Lernstand als „23.12.2026“; alles andere bleibt, wie es ist. */
export const datumText = (tag: unknown): string => String(tag).replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$3.$2.$1");
