"use client";

type Props = {
  copyright: string;
  links: { label: string; href: string }[];
};

export default function XMinimalFooter({ copyright, links }: Props) {
  return (
    <footer className="w-full text-center py-4 px-4 text-(--text)">
      <span className="text-sm opacity-60">
        {copyright}
        {links.length > 0 && (
          <span>
            {" — "}
            {links.map((link, i) => (
              <span key={link.href}>
                {i > 0 && <span> · </span>}
                <a href={link.href} className="text-(--accent) hover:opacity-70 transition-opacity no-underline">
                  {link.label}
                </a>
              </span>
            ))}
          </span>
        )}
      </span>
    </footer>
  );
}
