const channels = [
  { label: "Email", badge: "@", href: "mailto:daniel@puma-bs.co.uk" },
  { label: "Phone", badge: "☎", href: "tel:07356015027" },
  { label: "WhatsApp", badge: "WA", href: "https://wa.me/447356015027" },
  {
    label: "Facebook",
    badge: "f",
    href: "https://www.facebook.com/profile.php?id=61578176484448&locale=en_GB",
  },
  {
    label: "LinkedIn",
    badge: "in",
    href: "https://www.linkedin.com/company/puma-business-services-ltd/",
  },
  {
    label: "Instagram",
    badge: "IG",
    href: "https://www.instagram.com/_puma_bs/",
  },
];

export default function ContactBurst() {
  return (
    <details className="contact-burst">
      <summary>
        <span className="burst-trigger">
          <span className="burst-mark" aria-hidden="true" />
          <span>Contact Puma</span>
        </span>
        <span className="burst-toggle" aria-hidden="true" />
      </summary>
      <ul role="list" aria-label="Contact options">
        {channels.map(({ label, badge, href }) => {
          const external = href.startsWith("https:");
          return (
            <li key={label}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                <span className="channel-badge" aria-hidden="true">
                  {badge}
                </span>
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
