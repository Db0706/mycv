import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { type Gallery, type Shot, type Showcase } from '@/lib/projects-data';

export const showcaseCss = `
  .sc-stage { border: 1px solid #1f1f22; border-radius: 20px; padding: 48px; margin-bottom: 72px; overflow: hidden; }
  .sc-stage.is-phone { padding: 56px 48px 40px; }
  .sc-block { margin-bottom: 72px; }
  .sc-title { font-size: 24px; font-weight: 700; color: #e5e5e5; margin: 0 0 24px; }
  .sc-grid { display: grid; gap: 28px 24px; }
  .sc-grid.browser.multi { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sc-grid.page { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .sc-grid.phone { grid-template-columns: repeat(3, minmax(0, 260px)); justify-content: center; gap: 32px; }
  .sc-shot { margin: 0; min-width: 0; }
  .sc-shot img { display: block; width: 100%; height: auto; }
  .sc-shot figcaption { font-size: 14px; color: #999; line-height: 1.5; margin-top: 12px; }
  .sc-grid.phone figcaption { text-align: center; }
  .sc-stage figcaption { color: #d4d4d8; }
  .sc-frame { display: block; border: 1px solid #2a2a2e; border-radius: 12px; overflow: hidden; background: #131316; text-decoration: none; transition: border-color 0.18s ease; }
  a.sc-frame:hover { border-color: #ff6b35; }
  a.sc-frame:focus-visible { outline: 2px solid #ff6b35; outline-offset: 3px; }
  .sc-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 14px; font-size: 12px; color: #a1a1aa; font-family: var(--font-geist-mono), monospace; border-bottom: 1px solid #2a2a2e; }
  .sc-bar span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sc-bar svg { flex: none; }
  .sc-phone { border: 7px solid #17171b; outline: 1px solid #3a3a42; border-radius: 34px; overflow: hidden; background: #000; }
  .sc-stage .sc-phone { box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45); }
  .sc-page { border-radius: 4px; overflow: hidden; background: #fffdf6; }
  .sc-features { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sc-cta { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; padding: 32px; margin-bottom: 48px; background: #0f0f0f; border: 1px solid #1f1f22; border-radius: 16px; }
  @media (max-width: 768px) {
    .sc-stage { padding: 16px; border-radius: 14px; margin-bottom: 48px; }
    .sc-stage.is-phone { padding: 28px 0 20px; }
    .sc-block { margin-bottom: 48px; }
    .sc-grid.browser.multi, .sc-features { grid-template-columns: minmax(0, 1fr); }
    .sc-grid.page { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 14px; }
    .sc-grid.phone { display: flex; justify-content: flex-start; gap: 18px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 2px 24px 8px; }
    .sc-block .sc-grid.phone { margin: 0 -16px; max-width: none; padding: 2px 16px 8px; }
    .sc-grid.phone .sc-shot { flex: 0 0 62%; scroll-snap-align: center; }
    .sc-cta { padding: 24px; }
  }
`;

function BrowserShot({ shot, wide, priority }: { shot: Shot; wide: boolean; priority: boolean }) {
  const image = (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={2000}
      height={1250}
      sizes={wide ? '(max-width: 768px) 100vw, 1080px' : '(max-width: 768px) 100vw, 520px'}
      priority={priority}
    />
  );
  if (!shot.href) return <div className="sc-frame">{image}</div>;
  return (
    <a className="sc-frame" href={shot.href} target="_blank" rel="noopener noreferrer">
      <div className="sc-bar">
        <span>{shot.href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
        <ExternalLink size={13} aria-hidden />
      </div>
      {image}
    </a>
  );
}

function GalleryGrid({ gallery, priority = false }: { gallery: Gallery; priority?: boolean }) {
  const { kind, shots } = gallery;
  const multi = shots.length > 1;
  return (
    <div
      className={`sc-grid ${kind}${multi ? ' multi' : ''}`}
      {...(kind === 'phone' ? { tabIndex: 0, role: 'group', 'aria-label': 'App screenshots' } : {})}
    >
      {shots.map((shot) => (
        <figure key={shot.src} className="sc-shot">
          {kind === 'browser' && <BrowserShot shot={shot} wide={!multi} priority={priority} />}
          {kind === 'phone' && (
            <div className="sc-phone">
              <Image src={shot.src} alt={shot.alt} width={780} height={1736} sizes="(max-width: 768px) 62vw, 260px" priority={priority} />
            </div>
          )}
          {kind === 'page' && (
            <div className="sc-page">
              <Image src={shot.src} alt={shot.alt} width={1200} height={1200} sizes="(max-width: 768px) 50vw, 260px" />
            </div>
          )}
          {shot.caption && <figcaption>{shot.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function ShowcaseHero({ showcase }: { showcase: Showcase }) {
  return (
    <div
      className={`sc-stage is-${showcase.hero.kind}`}
      style={{ background: `radial-gradient(circle at 50% 0%, ${showcase.accent}b3 0%, ${showcase.accent}33 55%, #0f0f12 100%)` }}
    >
      <GalleryGrid gallery={showcase.hero} priority />
    </div>
  );
}

export function GalleryBlock({ gallery }: { gallery: Gallery }) {
  return (
    <section className="sc-block">
      {gallery.title && <h2 className="sc-title">{gallery.title}</h2>}
      <GalleryGrid gallery={gallery} />
    </section>
  );
}
