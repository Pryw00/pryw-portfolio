/**
 * Opens the sealed contact values from `data/contact.ts` only when someone
 * clicks. Markup: `data-contact="mail|tel|wa|copy"` plus `data-v="<sealed>"`.
 * One delegated listener, so it survives view transitions.
 */
const KEY = "pryw";

function unseal(sealed: string): string {
  return [...atob(sealed)]
    .map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ KEY.charCodeAt(i % KEY.length)))
    .join("");
}

document.addEventListener("click", async (event) => {
  const el = (event.target as Element | null)?.closest<HTMLElement>("[data-contact]");
  if (!el?.dataset.v) return;
  event.preventDefault();
  const value = unseal(el.dataset.v);

  switch (el.dataset.contact) {
    case "mail":
      window.location.href = `mailto:${value}`;
      break;
    case "tel":
      window.location.href = `tel:${value}`;
      break;
    case "wa":
      window.open(`https://wa.me/${value}`, "_blank", "noopener,noreferrer");
      break;
    case "copy": {
      const hint = el.querySelector(".copy-hint");
      try {
        await navigator.clipboard.writeText(value);
        if (hint) hint.textContent = el.dataset.copied ?? "";
      } catch {
        window.location.href = `mailto:${value}`;
      }
      setTimeout(() => {
        if (hint) hint.textContent = el.dataset.label ?? "";
      }, 1800);
      break;
    }
  }
});
