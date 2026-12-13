import Link from "next/link";
import type { ReactNode } from "react";

/** A titled section over the letterhead rule: a swipeable row of whole cards on a phone, a grid on wider screens. */
export function Shelf({ id, title, more, children }: { id: string; title: string; more?: { href: string; label: string }; children: ReactNode }) {
  return (
    <section className="sect" aria-labelledby={id}>
      <div className="sect__head">
        <h2 id={id} className="sect__title">
          {title}
        </h2>
        {more && (
          <Link href={more.href} className="more">
            {more.label}
          </Link>
        )}
      </div>
      <div className="rule" aria-hidden="true" />
      <div className="shelf">{children}</div>
    </section>
  );
}
