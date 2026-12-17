// Canal de eventos entre slices: ninguém importa outro slice, todos falam por aqui.
const channel = new EventTarget();

export const emit = (name, detail) => channel.dispatchEvent(new CustomEvent(name, { detail }));

export const on = (name, handler) => {
  const listener = (event) => handler(event.detail);
  channel.addEventListener(name, listener);
  return () => channel.removeEventListener(name, listener);
};
