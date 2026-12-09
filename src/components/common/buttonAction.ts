import type { MouseEventHandler } from "react";

export function createActionHandler(
  href: string | undefined,
  onClick: MouseEventHandler<HTMLButtonElement> | undefined,
): MouseEventHandler<HTMLButtonElement> {
  return (event) => {
    onClick?.(event);
    if (event.defaultPrevented || !href) return;

    if (!href.startsWith("#")) {
      window.location.assign(href);
      return;
    }

    const target = document.querySelector<HTMLElement>(href);
    if (!target) {
      window.location.hash = href;
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}
