export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export function on(el, evt, handler, opts) { el.addEventListener(evt, handler, opts); return () => el.removeEventListener(evt, handler, opts); }
export function toggleClass(el, cls) { el.classList.toggle(cls); }