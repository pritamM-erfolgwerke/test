import { CmsSections, CmsLink, CmsFigure } from '@/components/cms-content';
import { getPublicPage, pageMetadata, OrganizationMetadata } from '@/lib/public-page';
import { CooperationLayers } from '@/components/cooperation-layers';
import { LayerButton, HighlightGroup, Network, NetworkLine, NetworkNode, AnimatedFigure } from '@/components/art-interactions';
import { ProductDirectory } from '@/components/catalog';

export const generateMetadata = () => pageMetadata('index');

export default async function HomePage() {
  const data = await getPublicPage('index');
  if (!data) return null;
  const { page, products, settings, locale } = data;
  const german = locale === 'de';

  return (
    <main id="main" data-page="index">
      <OrganizationMetadata siteName={settings.siteName} headerLogo={settings.headerLogo} />
      <CmsSections sections={page.sections} views={{
          // Hero and solution areas
          'section-1': ({ text, field }) => (
            <div className="mx-auto max-w-site px-gutter">
              <section className="hero overflow-visible">
                <div>
                  <p className="meta mb-4 font-semibold">{text('item-1')}</p>
                  <h1 className="text-hero">{text('item-2')}</h1>
                  <p className="lead">{text('item-3')}</p>
                  <div className="btns">
                    <CmsLink className="btn btn--ink" field={field('item-4')}>{text('item-5')}</CmsLink>
                    <CmsLink className="btn btn--line" field={field('item-6')}>{text('item-7')}</CmsLink>
                  </div>
                  <p className="meta mt-5.5 gap-3.5 flex-wrap">
                    <span className="inline-flex gap-1.5 items-center text-cooperion-blue">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="text-cooperion-muted">{text('item-8')}</span>
                    </span>
                    <span className="inline-flex gap-1.5 items-center text-cooperion-blue">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="text-cooperion-muted">{text('item-9')}</span>
                    </span>
                  </p>
                </div>
                <div className="relative w-full justify-self-stretch max-[860px]:mx-auto max-[860px]:max-w-[420px]">
                  <CooperationLayers
                    locale={locale}
                    animate
                    className="min-[861px]:w-[128%] min-[861px]:[margin:-6%_-34%_-10%_4%]"
                    labels={[text('item-10'), text('item-11'), text('item-12'), text('item-13'), text('item-14'), text('item-15'), text('item-16'), text('item-17')]}
                  />
                </div>
              </section>
              <nav className="sectors" aria-label={german ? 'Lösungsbereiche' : 'Solution areas'}>
                <CmsLink className="sector [--c:#C60078] [--k:#C60078]" field={field('item-18')}>
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="5" width="16" height="11" rx="1.5" />
                    <path d="M2 19h20" />
                    <path d="M9.5 10.5h5" />
                  </svg>
                  <b>{text('item-19')}</b>
                  <i />
                </CmsLink>
                <CmsLink className="sector [--c:#0056A8] [--k:#0056A8]" field={field('item-20')}>
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="8" cy="12" r="5" />
                    <circle cx="16" cy="12" r="5" />
                  </svg>
                  <b>{text('item-21')}</b>
                  <i />
                </CmsLink>
                <CmsLink className="sector [--c:#28B8EB] [--k:#006F9C]" field={field('item-22')}>
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />
                  </svg>
                  <b>{text('item-23')}</b>
                  <i />
                </CmsLink>
                <CmsLink className="sector [--c:#FF7900] [--k:#B84F00]" field={field('item-24')}>
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="m15.5 8.5-2 5-5 2 2-5z" />
                  </svg>
                  <b>{text('item-25')}</b>
                  <i />
                </CmsLink>
              </nav>
            </div>
          ),
          // Cooperion in numbers
          'section-2': ({ text }) => (
            <section className="py-section bg-cooperion-grey" aria-label={german ? 'Cooperion in Zahlen' : 'Cooperion in numbers'}>
              <div className="mx-auto max-w-site px-gutter">
                <div className="asym">
                  <h2 className="text-section-title">{text('item-1')}</h2>
                  <p className="lead">{text('item-2')}</p>
                </div>
                <div className="stats">
                  <div className="stat [--k:#0056A8]">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
                      <circle cx="16.5" cy="9" r="2.5" />
                      <path d="M15.6 13.6c.3-.1.6-.1.9-.1 2.5 0 4.5 2 4.5 4.5" />
                    </svg>
                    <div>
                      <b>{text('item-3')}</b>
                      <span>{text('item-4')}</span>
                    </div>
                    <span className="text-note text-cooperion-muted m-0">{text('item-5')}</span>
                  </div>
                  <div className="stat [--k:#C60078]">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18" />
                      <path d="M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
                    </svg>
                    <div>
                      <b>{text('item-6')}</b>
                      <span>{text('item-7')}</span>
                    </div>
                    <span className="text-note text-cooperion-muted m-0">{text('item-8')}</span>
                  </div>
                  <div className="stat [--k:#B84F00]">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 8.5 12 4l9 4.5-9 4.5z" />
                      <path d="M7 10.6V15c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.4" />
                    </svg>
                    <div>
                      <b>{text('item-9')}</b>
                      <span>{text('item-10')}</span>
                    </div>
                    <span className="text-note text-cooperion-muted m-0">{text('item-11')}</span>
                  </div>
                  <div className="stat [--k:#006F9C]">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <div>
                      <b>{text('item-12')}</b>
                      <span>{text('item-13')}</span>
                    </div>
                    <span className="text-note text-cooperion-muted m-0">{text('item-14')}</span>
                  </div>
                </div>
              </div>
            </section>
          ),
          // Our story
          'section-3': ({ text }) => (
            <section className="py-section">
              <div className="mx-auto max-w-site px-gutter">
                <div className="story">
                  <h2>{text('item-1')}</h2>
                  <div className="story__txt">
                    <p>{text('item-2')}</p>
                    <p>{text('item-3')}</p>
                    <p>{text('item-4')}</p>
                    <div className="bignum">
                      <b>{text('item-5')}</b>
                      <p>
                        <strong className="text-cooperion-ink">{text('item-6')}</strong>
                        {text('item-7')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ),
          // Full-width member photo
          'section-4': ({ text, field }) => (
            <CmsFigure className="bleed m-0" field={field('item-1')}
              fallback={(
                <>
                  <div className="bleed__img">
                    <svg className="arcs" viewBox="0 0 700 700" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
                      <circle cx="700" cy="700" r="700.0" fill="#00468A" />
                      <circle cx="700" cy="700" r="513.3" fill="#C60078" />
                      <circle cx="700" cy="700" r="326.7" fill="#FFB900" />
                    </svg>
                  </div>
                </>
              )}>
              <figcaption>
                <b>{text('item-2')}</b>
                {text('item-3')}
              </figcaption>
            </CmsFigure>
          ),
          // Quote
          'section-5': ({ text }) => (
            <section className="bigquote">
              <div className="mx-auto max-w-site px-gutter">
                <blockquote>
                  {text('item-1')}
                  <span>{text('item-2')}</span>
                  {text('item-3')}
                </blockquote>
                <p>{text('item-4')}</p>
              </div>
            </section>
          ),
          // Explore the layers
          'section-6': ({ text }) => (
            <HighlightGroup>
              <section className="py-section bg-cooperion-grey">
                <div className="mx-auto max-w-site px-gutter row items-center">
                  <div>
                    <h2 className="text-section-title">{text('item-1')}</h2>
                    <p className="lead">{text('item-2')}</p>
                    <div className="lbtns">
                      <LayerButton className="lbtn [--c:#001631]" value="shell">
                        <i />
                        <span>
                          <b>{text('item-3')}</b>
                          {text('item-4')}
                        </span>
                      </LayerButton>
                      <LayerButton className="lbtn [--c:#C60078]" value="svc">
                        <i />
                        <span>
                          <b>{text('item-5')}</b>
                          {text('item-6')}
                        </span>
                      </LayerButton>
                      <LayerButton className="lbtn [--c:#FFE08A]" value="core">
                        <i />
                        <span>
                          <b>{text('item-7')}</b>
                          {text('item-8')}
                        </span>
                      </LayerButton>
                    </div>
                  </div>
                  <div className="max-w-125 justify-self-end w-full">
                    <CooperationLayers locale={locale} labels={[text('item-9'), text('item-10'), text('item-11'), text('item-12'), text('item-13'), text('item-14'), text('item-15'), text('item-16')]} />
                  </div>
                </div>
              </section>
            </HighlightGroup>
          ),
          // Member network
          'section-7': ({ text }) => (
            <HighlightGroup>
              <section className="py-section">
                <div className="mx-auto max-w-site px-gutter">
                  <div className="asym mb-9">
                    <h2 className="text-section-title">{text('item-1')}</h2>
                    <p className="lead">{text('item-2')}</p>
                  </div>
                  <Network className="net" viewBox="0 0 1000 400" fontFamily="Plus Jakarta Sans, Arial" aria-label={text('item-1')}>
                    <NetworkLine d="M160 70 C260.0 70 260.0 70 400 70" stroke="#C60078" strokeWidth="2.5" fill="none" opacity=".55" value="member-a" />
                    <NetworkLine d="M160 70 C260.0 70 260.0 160 400 160" stroke="#0056A8" strokeWidth="2.5" fill="none" opacity=".55" value="member-a" />
                    <NetworkLine d="M160 160 C260.0 160 260.0 250 400 250" stroke="#28B8EB" strokeWidth="2.5" fill="none" opacity=".55" value="member-b" />
                    <NetworkLine d="M160 250 C260.0 250 260.0 160 400 160" stroke="#0056A8" strokeWidth="2.5" fill="none" opacity=".55" value="member-c" />
                    <NetworkLine d="M160 340 C260.0 340 260.0 340 400 340" stroke="#FF7900" strokeWidth="2.5" fill="none" opacity=".55" value="member-d" />
                    <NetworkLine d="M840 70 C740.0 70 740.0 340 600 340" stroke="#FF7900" strokeWidth="2.5" fill="none" opacity=".55" value="member-e" />
                    <NetworkLine d="M840 70 C740.0 70 740.0 160 600 160" stroke="#0056A8" strokeWidth="2.5" fill="none" opacity=".55" value="member-e" />
                    <NetworkLine d="M840 160 C740.0 160 740.0 70 600 70" stroke="#C60078" strokeWidth="2.5" fill="none" opacity=".55" value="member-f" />
                    <NetworkLine d="M840 250 C740.0 250 740.0 250 600 250" stroke="#28B8EB" strokeWidth="2.5" fill="none" opacity=".55" value="member-g" />
                    <NetworkLine d="M840 340 C740.0 340 740.0 70 600 70" stroke="#C60078" strokeWidth="2.5" fill="none" opacity=".55" value="member-h" />
                    <NetworkLine d="M840 340 C740.0 340 740.0 340 600 340" stroke="#FF7900" strokeWidth="2.5" fill="none" opacity=".55" value="member-h" />
                    <NetworkNode className="net-m" tabIndex={0} role="button" aria-label={text('item-24')} value="member-a">
                      <circle cx="120" cy="70" r="38" fill="#fff" stroke="#D6DCE6" strokeWidth="2" />
                      <text x="120" y="77" textAnchor="middle" fontSize="20" fontWeight="700" fill="#001631">{text('item-3')}</text>
                      <text x="68" y="75" textAnchor="end" fontSize="14" fill="#5A6478">{text('item-4')}</text>
                    </NetworkNode>
                    <NetworkNode className="net-m" tabIndex={0} role="button" aria-label={text('item-28')} value="member-b">
                      <circle cx="120" cy="160" r="38" fill="#fff" stroke="#D6DCE6" strokeWidth="2" />
                      <text x="120" y="167" textAnchor="middle" fontSize="20" fontWeight="700" fill="#001631">{text('item-5')}</text>
                      <text x="68" y="165" textAnchor="end" fontSize="14" fill="#5A6478">{text('item-6')}</text>
                    </NetworkNode>
                    <NetworkNode className="net-m" tabIndex={0} role="button" aria-label={text('item-31')} value="member-c">
                      <circle cx="120" cy="250" r="38" fill="#fff" stroke="#D6DCE6" strokeWidth="2" />
                      <text x="120" y="257" textAnchor="middle" fontSize="20" fontWeight="700" fill="#001631">{text('item-7')}</text>
                      <text x="68" y="255" textAnchor="end" fontSize="14" fill="#5A6478">{text('item-8')}</text>
                    </NetworkNode>
                    <NetworkNode className="net-m" tabIndex={0} role="button" aria-label={text('item-34')} value="member-d">
                      <circle cx="120" cy="340" r="38" fill="#fff" stroke="#D6DCE6" strokeWidth="2" />
                      <text x="120" y="347" textAnchor="middle" fontSize="20" fontWeight="700" fill="#001631">{text('item-9')}</text>
                      <text x="68" y="345" textAnchor="end" fontSize="14" fill="#5A6478">{text('item-10')}</text>
                    </NetworkNode>
                    <NetworkNode className="net-m" tabIndex={0} role="button" aria-label={text('item-37')} value="member-e">
                      <circle cx="880" cy="70" r="38" fill="#fff" stroke="#D6DCE6" strokeWidth="2" />
                      <text x="880" y="77" textAnchor="middle" fontSize="20" fontWeight="700" fill="#001631">{text('item-11')}</text>
                      <text x="932" y="75" textAnchor="start" fontSize="14" fill="#5A6478">{text('item-12')}</text>
                    </NetworkNode>
                    <NetworkNode className="net-m" tabIndex={0} role="button" aria-label={text('item-41')} value="member-f">
                      <circle cx="880" cy="160" r="38" fill="#fff" stroke="#D6DCE6" strokeWidth="2" />
                      <text x="880" y="167" textAnchor="middle" fontSize="20" fontWeight="700" fill="#001631">{text('item-13')}</text>
                      <text x="932" y="165" textAnchor="start" fontSize="14" fill="#5A6478">{text('item-14')}</text>
                    </NetworkNode>
                    <NetworkNode className="net-m" tabIndex={0} role="button" aria-label={text('item-44')} value="member-g">
                      <circle cx="880" cy="250" r="38" fill="#fff" stroke="#D6DCE6" strokeWidth="2" />
                      <text x="880" y="257" textAnchor="middle" fontSize="20" fontWeight="700" fill="#001631">{text('item-15')}</text>
                      <text x="932" y="255" textAnchor="start" fontSize="14" fill="#5A6478">{text('item-16')}</text>
                    </NetworkNode>
                    <NetworkNode className="net-m" tabIndex={0} role="button" aria-label={text('item-47')} value="member-h">
                      <circle cx="880" cy="340" r="38" fill="#fff" stroke="#D6DCE6" strokeWidth="2" />
                      <text x="880" y="347" textAnchor="middle" fontSize="20" fontWeight="700" fill="#001631">{text('item-17')}</text>
                      <text x="932" y="345" textAnchor="start" fontSize="14" fill="#5A6478">{text('item-18')}</text>
                    </NetworkNode>
                    <g>
                      <rect x="400" y="42" width="200" height="56" rx="28" fill="#C60078" />
                      <text x="500" y="75" textAnchor="middle" fontSize="15" fontWeight="600" fill="#FFFFFF">{text('item-19')}</text>
                    </g>
                    <g>
                      <rect x="400" y="132" width="200" height="56" rx="28" fill="#0056A8" />
                      <text x="500" y="165" textAnchor="middle" fontSize={german ? 12 : 15} fontWeight="600" fill="#FFFFFF">{text('item-20')}</text>
                    </g>
                    <g>
                      <rect x="400" y="222" width="200" height="56" rx="28" fill="#28B8EB" />
                      <text x="500" y="255" textAnchor="middle" fontSize={german ? 12 : 15} fontWeight="600" fill="#001631">{text('item-21')}</text>
                    </g>
                    <g>
                      <rect x="400" y="312" width="200" height="56" rx="28" fill="#FF7900" />
                      <text x="500" y="345" textAnchor="middle" fontSize="15" fontWeight="600" fill="#001631">{text('item-22')}</text>
                    </g>
                  </Network>
                  <ul className="netlist">
                    <li>
                      <span className="mono [--c:#fff] [--t:#001631] [border:2px_solid_var(--color-cooperion-mist)]">{text('item-23')}</span>
                      <span>
                        <b className="text-cooperion-ink">{text('item-24')}</b>
                        <span className="meta mt-1 flex-wrap">
                          <span className="dot [--c:#C60078]" />
                          {text('item-25')}
                          <span className="dot [--c:#0056A8]" />
                          {text('item-26')}
                        </span>
                      </span>
                    </li>
                    <li>
                      <span className="mono [--c:#fff] [--t:#001631] [border:2px_solid_var(--color-cooperion-mist)]">{text('item-27')}</span>
                      <span>
                        <b className="text-cooperion-ink">{text('item-28')}</b>
                        <span className="meta mt-1 flex-wrap">
                          <span className="dot [--c:#28B8EB]" />
                          {text('item-29')}
                        </span>
                      </span>
                    </li>
                    <li>
                      <span className="mono [--c:#fff] [--t:#001631] [border:2px_solid_var(--color-cooperion-mist)]">{text('item-30')}</span>
                      <span>
                        <b className="text-cooperion-ink">{text('item-31')}</b>
                        <span className="meta mt-1 flex-wrap">
                          <span className="dot [--c:#0056A8]" />
                          {text('item-32')}
                        </span>
                      </span>
                    </li>
                    <li>
                      <span className="mono [--c:#fff] [--t:#001631] [border:2px_solid_var(--color-cooperion-mist)]">{text('item-33')}</span>
                      <span>
                        <b className="text-cooperion-ink">{text('item-34')}</b>
                        <span className="meta mt-1 flex-wrap">
                          <span className="dot [--c:#FF7900]" />
                          {text('item-35')}
                        </span>
                      </span>
                    </li>
                    <li>
                      <span className="mono [--c:#fff] [--t:#001631] [border:2px_solid_var(--color-cooperion-mist)]">{text('item-36')}</span>
                      <span>
                        <b className="text-cooperion-ink">{text('item-37')}</b>
                        <span className="meta mt-1 flex-wrap">
                          <span className="dot [--c:#FF7900]" />
                          {text('item-38')}
                          <span className="dot [--c:#0056A8]" />
                          {text('item-39')}
                        </span>
                      </span>
                    </li>
                    <li>
                      <span className="mono [--c:#fff] [--t:#001631] [border:2px_solid_var(--color-cooperion-mist)]">{text('item-40')}</span>
                      <span>
                        <b className="text-cooperion-ink">{text('item-41')}</b>
                        <span className="meta mt-1 flex-wrap">
                          <span className="dot [--c:#C60078]" />
                          {text('item-42')}
                        </span>
                      </span>
                    </li>
                    <li>
                      <span className="mono [--c:#fff] [--t:#001631] [border:2px_solid_var(--color-cooperion-mist)]">{text('item-43')}</span>
                      <span>
                        <b className="text-cooperion-ink">{text('item-44')}</b>
                        <span className="meta mt-1 flex-wrap">
                          <span className="dot [--c:#28B8EB]" />
                          {text('item-45')}
                        </span>
                      </span>
                    </li>
                    <li>
                      <span className="mono [--c:#fff] [--t:#001631] [border:2px_solid_var(--color-cooperion-mist)]">{text('item-46')}</span>
                      <span>
                        <b className="text-cooperion-ink">{text('item-47')}</b>
                        <span className="meta mt-1 flex-wrap">
                          <span className="dot [--c:#C60078]" />
                          {text('item-48')}
                          <span className="dot [--c:#FF7900]" />
                          {text('item-49')}
                        </span>
                      </span>
                    </li>
                  </ul>
                  <p className="text-note text-cooperion-muted mt-3.5">{text('item-50')}</p>
                </div>
              </section>
            </HighlightGroup>
          ),
          // Project timeline
          'section-8': ({ text, field }) => (
            <section className="py-section bg-cooperion-paper">
              <div className="mx-auto max-w-site px-gutter asym">
                <div>
                  <h2 className="text-section-title">{text('item-1')}</h2>
                  <p className="lead mt-3">{text('item-2')}</p>
                  <div className="btns">
                    <CmsLink className="btn btn--ink btn--sm" field={field('item-3')}>{text('item-4')}</CmsLink>
                  </div>
                </div>
                <ol className="tl">
                  <li className="[--c:#C60078]">
                    <span className="tl-dot" />
                    <h3 className="text-card-title">{text('item-5')}</h3>
                    <p>{text('item-6')}</p>
                  </li>
                  <li className="[--c:#FF7900]">
                    <span className="tl-dot" />
                    <h3 className="text-card-title">{text('item-7')}</h3>
                    <p>{text('item-8')}</p>
                  </li>
                  <li className="[--c:#FFB900]">
                    <span className="tl-dot" />
                    <h3 className="text-card-title">{text('item-9')}</h3>
                    <p>{text('item-10')}</p>
                  </li>
                  <li className="[--c:#28B8EB]">
                    <span className="tl-dot" />
                    <h3 className="text-card-title">{text('item-11')}</h3>
                    <p>{text('item-12')}</p>
                  </li>
                  <li className="[--c:#0056A8]">
                    <span className="tl-dot" />
                    <h3 className="text-card-title">{text('item-13')}</h3>
                    <p>{text('item-14')}</p>
                  </li>
                </ol>
              </div>
            </section>
          ),
          // Member story
          'section-9': ({ text, field }) => (
            <section className="py-section">
              <div className="mx-auto max-w-site px-gutter">
                <div className="mstory">
                  <CmsFigure className="pic [--c:#FF7900] [--ar:4/3]" field={field('item-1')}
                    fallback={(
                      <>
                        <svg className="arcs" viewBox="0 0 500 500" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
                          <circle cx="500" cy="500" r="500.0" fill="#FF912E" />
                          <circle cx="500" cy="500" r="366.7" fill="#FFAF66" />
                          <circle cx="500" cy="500" r="233.3" fill="#FFCC9E" />
                        </svg>
                        <span className="cap">{text('item-2')}</span>
                      </>
                    )} />
                  <div className="mstory__t">
                    <p className="meta">
                      <span className="dot [--c:#C60078]" />
                      {text('item-3')}
                    </p>
                    <h2 className="text-section-title">{text('item-4')}</h2>
                    <p>{text('item-5')}</p>
                    <ol>
                      <li>
                        <b>{text('item-6')}</b>
                        <span>{text('item-7')}</span>
                      </li>
                      <li>
                        <b>{text('item-8')}</b>
                        <span>{text('item-9')}</span>
                      </li>
                      <li>
                        <b>{text('item-10')}</b>
                        <span>{text('item-11')}</span>
                      </li>
                      <li>
                        <b>{text('item-12')}</b>
                        <span>{text('item-13')}</span>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </section>
          ),
          // Featured products
          'section-10': ({ text, field }) => (
            <section className="py-section bg-cooperion-grey">
              <div className="mx-auto max-w-site px-gutter">
                <div className="flex justify-between items-end gap-4 mb-7">
                  <h2 className="text-section-title">{text('item-1')}</h2>
                  <CmsLink className="more" field={field('item-2')}>{text('item-3')}</CmsLink>
                </div>
                <ProductDirectory products={products} featured />
              </div>
            </section>
          ),
          // Regions
          'worldwide': ({ text, field }) => (
            <section className="py-section" id="worldwide">
              <div className="mx-auto max-w-site px-gutter row">
                <div>
                  <h2 className="text-section-title">{text('item-1')}</h2>
                  <p className="lead">{text('item-2')}</p>
                  <ul className="regions">
                    <li>
                      <CmsLink field={field('item-3')}>
                        <span className="dot [--c:#0056A8]" />
                        {text('item-4')}
                      </CmsLink>
                    </li>
                    <li>
                      <CmsLink field={field('item-5')}>
                        <span className="dot [--c:#C60078]" />
                        {text('item-6')}
                      </CmsLink>
                    </li>
                    <li>
                      <CmsLink field={field('item-7')}>
                        <span className="dot [--c:#FF7900]" />
                        {text('item-8')}
                      </CmsLink>
                    </li>
                    <li>
                      <CmsLink field={field('item-9')}>
                        <span className="dot [--c:#FFB900]" />
                        {text('item-10')}
                      </CmsLink>
                    </li>
                    <li>
                      <CmsLink field={field('item-11')}>
                        <span className="dot [--c:#28B8EB]" />
                        {text('item-12')}
                      </CmsLink>
                    </li>
                  </ul>
                </div>
                <AnimatedFigure className="globe m-0">
                  <svg viewBox="0 0 520 520" role="img" aria-label={german ? 'Die USA und ihre Verbindungen zu Partnerregionen' :
                    'Illustration of the United States connected to partner regions'}>
                    <circle cx="260" cy="260" r="240" fill="#001631" />
                    <g fill="none" stroke="#2A4F86" strokeWidth="1.2">
                      <ellipse cx="260" cy="260" rx="170" ry="240" />
                      <ellipse cx="260" cy="260" rx="90" ry="240" />
                      <path d="M260 20v480" />
                      <ellipse cx="260" cy="260" rx="240" ry="80" />
                      <ellipse cx="260" cy="260" rx="240" ry="160" />
                      <path d="M20 260h480" />
                    </g>
                    <g className="routes" fill="none" strokeWidth="2.6" strokeLinecap="round">
                      <path d="M175 200 Q260 80 330 175" stroke="#FFB900" />
                      <path d="M175 200 Q200 330 225 360" stroke="#28B8EB" />
                      <path d="M175 200 Q300 240 300 330" stroke="#FF7900" />
                      <path d="M175 200 Q320 140 410 245" stroke="#C60078" />
                    </g>
                    <circle cx="175" cy="200" r="10" fill="#FFB900" />
                    <circle className="pulse" cx="175" cy="200" r="22" fill="none" stroke="#FFB900" />
                    <circle cx="330" cy="175" r="6" fill="#fff" />
                    <circle cx="225" cy="360" r="6" fill="#fff" />
                    <circle cx="300" cy="330" r="6" fill="#fff" />
                    <circle cx="410" cy="245" r="6" fill="#fff" />
                    <text x="150" y="178" fill="#fff" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, Arial">{text('item-13')}</text>
                  </svg>
                  <figcaption className="text-note text-cooperion-muted center mt-2.5">{text('item-14')}</figcaption>
                </AnimatedFigure>
              </div>
            </section>
          ),
          // Contact banner
          'section-12': ({ text, field }) => (
            <section className="strip">
              <div className="mx-auto max-w-site px-gutter">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="1.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                <b>
                  {text('item-1')}
                  <br />
                  {text('item-2')}
                </b>
                <p>{text('item-3')}</p>
                <CmsLink className="btn btn--gold btn--sm" field={field('item-4')}>{text('item-5')}</CmsLink>
              </div>
            </section>
          ),
      }} />
    </main>
  );
}
