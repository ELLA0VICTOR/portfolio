import { nav } from '../content/site';

/** Top navigation, overlaid on the hero. Text links only; no logo. */
export function Nav() {
  return (
    <nav
      aria-label="Main"
      className="absolute inset-x-0 top-0 z-5 flex items-center justify-end gap-4 px-(--edge) py-5 text-on"
    >
      <ul className="nav-list m-0 flex list-none flex-wrap gap-[clamp(14px,2.4vw,32px)] p-0">
        {nav.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="inline-block py-[10px] text-[16px] no-underline opacity-86 hover:opacity-100 hover:underline hover:decoration-1 hover:underline-offset-[6px]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
