'use client';
import { useState, type CSSProperties } from 'react';
import { usePathname } from 'next/navigation';
import { useSite } from '@/components/site/SiteProvider';
import TLink from '@/components/site/TLink';
import { POSTS } from '@/data/posts';
import { FILTERS, PROJECTS } from '@/data/projects';
import { NAV, OPEN_ROLES, SITE } from '@/data/site';
import { useChennaiClock } from '@/lib/hooks';
import styles from './MenuOverlay.module.css';

const FEATURED_WORKS = PROJECTS.slice(0, 4);
const TYPOLOGIES = FILTERS.filter((f) => f !== 'All');
const RECENT_POSTS = POSTS.slice(0, 3);

export default function MenuOverlay() {
  const { menuOpen } = useSite();
  const pathname = usePathname();
  const time = useChennaiClock();
  const [hov, setHov] = useState(0);
  const current = NAV[hov]?.key ?? 'home';

  return (
    <div
      id="site-menu"
      className={styles.menu}
      data-open={menuOpen || undefined}
      data-lenis-prevent
      aria-hidden={!menuOpen}
      inert={!menuOpen}
    >
      <div className={styles.scrollInner}>
        <div className={styles.metaBar}>
          <span className="eyebrow">{time ? `Chennai · ${time} IST` : 'Chennai Studio · IST'}</span>
          <span className="eyebrow">Architecture & Interior Design</span>
        </div>

        <div className={styles.grid}>
          <nav className={styles.nav} aria-label="Main">
            {NAV.map((n, i) => (
              <TLink
                key={n.href}
                href={n.href}
                className={styles.item}
                style={{ '--d': `${320 + i * 70}ms` } as CSSProperties}
                data-active={hov === i || undefined}
                aria-current={pathname === n.href ? 'page' : undefined}
                onMouseEnter={() => setHov(i)}
                onFocus={() => setHov(i)}
              >
                <span className={styles.num}>0{i + 1}</span>
                <span className={styles.word}>{n.label}</span>
              </TLink>
            ))}
          </nav>

          {/* Info-driven studio overview aligned with the hovered navigation entry */}
          <div className={styles.preview} aria-live="polite">
            <div className={styles.panel} data-on={current === 'home' || undefined}>
              <div className={styles.panelHead}>
                <span className="eyebrow">Practice Overview · Since 2014</span>
                <h2 className={styles.panelTitle}>Architecture & interior design shaped for how spaces are lived in.</h2>
              </div>
              <div className={styles.statsGrid}>
                {SITE.stats.map((st) => (
                  <div key={st.label} className={styles.infoCell}>
                    <span className="eyebrow">{st.label}</span>
                    <strong className={styles.statValue}>{st.value}{st.suffix ?? ''}</strong>
                    {st.note && <span className={styles.infoSub}>{st.note}</span>}
                  </div>
                ))}
              </div>
              <div className={styles.panelFoot}>
                <span className={styles.infoSub}>Led by {SITE.founder.name}</span>
                <TLink href="/" className={styles.panelAction}>Explore home ↗</TLink>
              </div>
            </div>

            <div className={styles.panel} data-on={current === 'works' || undefined}>
              <div className={styles.panelHead}>
                <span className="eyebrow">Selected Portfolio · Multi-Sector</span>
                <h2 className={styles.panelTitle}>Residential, hospitality and commercial works across South India.</h2>
              </div>
              <div className={styles.tags}>
                {TYPOLOGIES.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
              <ul className={styles.infoList}>
                {FEATURED_WORKS.map((p) => (
                  <li key={p.slug}>
                    <TLink href={`/work/${p.slug}`} className={styles.infoRow}>
                      <span>{p.name}</span>
                      <span className={styles.infoMeta}>{p.type} · {p.city} ↗</span>
                    </TLink>
                  </li>
                ))}
              </ul>
              <div className={styles.panelFoot}>
                <span className={styles.infoSub}>150+ projects delivered since 2014</span>
                <TLink href="/work" className={styles.panelAction}>View all works ↗</TLink>
              </div>
            </div>

            <div className={styles.panel} data-on={current === 'services' || undefined}>
              <div className={styles.panelHead}>
                <span className="eyebrow">Disciplines · Architecture & Interiors</span>
                <h2 className={styles.panelTitle}>One integrated practice from site masterplan to lighting handover.</h2>
              </div>
              <div className={styles.infoCards}>
                <TLink href="/contact?service=architecture" className={styles.infoCard}>
                  <div className={styles.infoCardHead}>
                    <strong>01 · Architecture</strong>
                    <span className="eyebrow">1:200 Scale ↗</span>
                  </div>
                  <p className={styles.infoSub}>Site orientation, massing, facade envelopes, statutory approvals and site supervision.</p>
                </TLink>
                <TLink href="/contact?service=interiors" className={styles.infoCard}>
                  <div className={styles.infoCardHead}>
                    <strong>02 · Interior Design</strong>
                    <span className="eyebrow">1:50 Scale ↗</span>
                  </div>
                  <p className={styles.infoSub}>Spatial planning, bespoke joinery, climate-tested materials and warm layered lighting.</p>
                </TLink>
              </div>
              <div className={styles.panelFoot}>
                <span className={styles.infoSub}>Turnkey & design consultancy</span>
                <TLink href="/services" className={styles.panelAction}>Explore services ↗</TLink>
              </div>
            </div>

            <div className={styles.panel} data-on={current === 'journal' || undefined}>
              <div className={styles.panelHead}>
                <span className="eyebrow">Studio Journal · {POSTS.length} Field Notes</span>
                <h2 className={styles.panelTitle}>Material research, coastal villa planning & South Indian design guides.</h2>
              </div>
              <ul className={styles.infoList}>
                {RECENT_POSTS.map((post) => (
                  <li key={post.slug}>
                    <TLink href={`/journal/${post.slug}`} className={styles.infoRow}>
                      <span className={styles.rowTitle}>{post.title}</span>
                      <span className={styles.infoMeta}>{post.category} · {post.readTime} ↗</span>
                    </TLink>
                  </li>
                ))}
              </ul>
              <div className={styles.panelFoot}>
                <span className={styles.infoSub}>Chennai · Bangalore · Hosur · Pondicherry</span>
                <TLink href="/journal" className={styles.panelAction}>Read journal ↗</TLink>
              </div>
            </div>

            <div className={styles.panel} data-on={current === 'contact' || undefined}>
              <div className={styles.panelHead}>
                <span className="eyebrow">New Project Desk · Chennai</span>
                <h2 className={styles.panelTitle}>Discuss your residence, workspace or hospitality commission.</h2>
              </div>
              <div className={styles.statsGrid}>
                <div className={styles.infoCell}>
                  <span className="eyebrow">Studio Address</span>
                  <span className={styles.infoText}>{SITE.address}</span>
                </div>
                <div className={styles.infoCell}>
                  <span className="eyebrow">Consultation Hours</span>
                  <span className={styles.infoText}>Monday – Saturday · 9:30 AM – 6:30 PM IST</span>
                </div>
                <div className={styles.infoCell}>
                  <span className="eyebrow">Telephone</span>
                  <span className={styles.infoText}>{SITE.phone}</span>
                </div>
                <div className={styles.infoCell}>
                  <span className="eyebrow">Response SLA</span>
                  <span className={styles.infoText}>Same working day via WhatsApp or call</span>
                </div>
              </div>
              <div className={styles.panelFoot}>
                <span className={styles.infoSub}>{SITE.email}</span>
                <TLink href="/contact" className={styles.panelAction}>Start a project ↗</TLink>
              </div>
            </div>

            <div className={styles.panel} data-on={current === 'careers' || undefined}>
              <div className={styles.panelHead}>
                <span className="eyebrow">Careers · {OPEN_ROLES.length} Open Roles</span>
                <h2 className={styles.panelTitle}>Join our studio of architects, visualizers and execution leads.</h2>
              </div>
              <ul className={styles.infoList}>
                {OPEN_ROLES.map((r) => (
                  <li key={r.id}>
                    <TLink href="/careers" className={styles.infoRow}>
                      <span>{r.title}</span>
                      <span className={styles.infoMeta}>{r.location} · {r.experience} ↗</span>
                    </TLink>
                  </li>
                ))}
              </ul>
              <div className={styles.panelFoot}>
                <span className={styles.infoSub}>Apply directly via our Careers form</span>
                <TLink href="/careers" className={styles.panelAction}>Open careers ↗</TLink>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.foot}>
          <span>{SITE.address}</span>
          <div className={styles.links}>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.whatsappDefaultUrl} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          </div>
        </div>
      </div>
    </div>
  );
}
