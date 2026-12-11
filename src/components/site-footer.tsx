import type { Settings } from "@/lib/content-types";
import { sectionFields, CmsImage, CmsLink } from "@/components/cms-content";
import { Newsletter } from "./forms";

export function SiteFooter({ settings }: { settings: Settings }) {
  if (!settings.footer?.visible) return null;
  const { text, field } = sectionFields(settings.footer);

  return (
    <footer className="ftr">
      <div className="mx-auto max-w-site px-gutter ftr__in">
        <div>
          <CmsImage
            className="ftr__logo"
            width={230}
            height={57}
            field={field("item-1")}
          />
          <ul className="ftr__links">
            <li>
              <CmsLink field={field("item-2")}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
                  <circle cx="16.5" cy="9" r="2.5" />
                  <path d="M15.6 13.6c.3-.1.6-.1.9-.1 2.5 0 4.5 2 4.5 4.5" />
                </svg>
                {text("item-3")}
              </CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-4")}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="5" r="2.2" />
                  <circle cx="5" cy="18" r="2.2" />
                  <circle cx="19" cy="18" r="2.2" />
                  <path d="M10.9 6.9 6.1 16M13.1 6.9 17.9 16M7.2 18h9.6" />
                </svg>
                {text("item-5")}
              </CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-6")}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                {text("item-7")}
              </CmsLink>
            </li>
          </ul>
          <h2 className="mt-9">{text("item-8")}</h2>
          <div className="socials">
            <CmsLink field={field("item-9")}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17" />
              </svg>
            </CmsLink>
            <CmsLink field={field("item-10")}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M17.5 6.5v.01" />
              </svg>
            </CmsLink>
            <CmsLink field={field("item-11")}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                <path d="m10 9.5 5 2.5-5 2.5z" />
              </svg>
            </CmsLink>
            <CmsLink field={field("item-12")}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
              </svg>
            </CmsLink>
          </div>
        </div>
        <div>
          <div className="ftr__news">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 3 3 10.5l7 2.5 2.5 7z" />
              <path d="M21 3 10 13" />
            </svg>
            <h2>{text("item-13")}</h2>
            <p>{text("item-14")}</p>
            <Newsletter
              field={field("item-15")}
              success={settings.newsletterSuccess}
              error={settings.newsletterError}
            />
          </div>
          <h2 className="mt-10">{text("item-16")}</h2>
          <div className="ftr__contact">
            <p>
              {text("item-17")}
              <br />
              {text("item-18")}
              <br />
              {text("item-19")}
              <br />
              {text("item-20")}
            </p>
            <CmsLink field={field("item-21")}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              {text("item-22")}
            </CmsLink>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-site px-gutter ftr__map">
        <p className="text-small">{text("item-23")}</p>
        <div>
          <h2>{text("item-24")}</h2>
          <ul>
            <li>
              <CmsLink field={field("item-25")}>{text("item-26")}</CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-27")}>{text("item-28")}</CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-29")}>{text("item-30")}</CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-31")}>{text("item-32")}</CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-33")}>{text("item-34")}</CmsLink>
            </li>
          </ul>
        </div>
        <div>
          <h2>{text("item-35")}</h2>
          <ul>
            <li>
              <CmsLink field={field("item-36")}>{text("item-37")}</CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-38")}>{text("item-39")}</CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-40")}>{text("item-41")}</CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-42")}>{text("item-43")}</CmsLink>
            </li>
          </ul>
        </div>
        <div>
          <h2>{text("item-44")}</h2>
          <ul>
            <li>
              <CmsLink field={field("item-45")}>{text("item-46")}</CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-47")}>{text("item-48")}</CmsLink>
            </li>
            <li>
              <CmsLink field={field("item-49")}>{text("item-50")}</CmsLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="ftr__bot">
        <div className="mx-auto max-w-site px-gutter">
          <span>{text("item-51")}</span>
          <CmsLink field={field("item-52")}>{text("item-53")}</CmsLink>
          <CmsLink field={field("item-54")}>{text("item-55")}</CmsLink>
          <CmsLink field={field("item-56")}>{text("item-57")}</CmsLink>
          <span className="marque">{text("item-58")}</span>
          <span>{text("item-59")}</span>
        </div>
      </div>
    </footer>
  );
}
