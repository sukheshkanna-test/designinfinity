'use client';
import { useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import { OPEN_ROLES, SITE } from '@/data/site';
import {
  buildCareerMailtoUrl,
  buildWhatsAppUrl,
  formatCareerWhatsApp,
  validateCareerApplication,
  type EnquiryErrors,
} from '@/lib/enquiry';
import styles from './CareersSection.module.css';

type Props = {
  standalone?: boolean;
};

/**
 * Dedicated studio careers portal listing open positions paired with an unprefilled
 * application form validating role, contact details and background before submission.
 */
export default function CareersSection({ standalone = false }: Props) {
  const [role, setRole] = useState<string>('');
  const [form, setForm] = useState({ name: '', phone: '', portfolio: '', note: '' });
  const [err, setErr] = useState<EnquiryErrors>({});
  const [actionLinks, setActionLinks] = useState<{ mailUrl?: string; waUrl?: string }>({});

  const selectRole = (title: string) => {
    setRole(title);
    setErr((prev) => ({ ...prev, role: undefined }));
    if (actionLinks.mailUrl || actionLinks.waUrl) setActionLinks({});
  };

  const setField = (k: 'name' | 'phone' | 'portfolio' | 'note') => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const v = e.target.value;
    setForm((prev) => ({ ...prev, [k]: v }));
    setErr((prev) => ({ ...prev, [k]: undefined }));
    if (actionLinks.mailUrl || actionLinks.waUrl) setActionLinks({});
  };

  const handleAction = (channel: 'mail' | 'whatsapp') => {
    const er = validateCareerApplication({ ...form, role });
    setErr(er);
    if (Object.keys(er).length) return;

    const mailUrl = buildCareerMailtoUrl({ ...form, role });
    const waUrl = buildWhatsAppUrl(formatCareerWhatsApp({ ...form, role }));
    setActionLinks({ mailUrl, waUrl });

    if (channel === 'mail') {
      window.location.href = mailUrl;
    } else {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="careers"
      className={styles.section}
      data-standalone={standalone || undefined}
      aria-label="Careers and open roles"
    >
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className="eyebrow eyebrow-rule">Careers — Open positions</span>
          {standalone ? (
            <h1 className={styles.title}>Build thoughtful spaces with us.</h1>
          ) : (
            <h2 className="h2">Build thoughtful spaces with us.</h2>
          )}
          <p className={styles.lede}>
            We welcome detail-driven architects, interior designers, visualizers and site leads to our CIT Nagar studio. Choose a position below and complete the application form to send your portfolio.
          </p>
        </Reveal>

        <div className={styles.layout}>
          <div className={styles.roles} role="radiogroup" aria-label="Open studio roles">
            {OPEN_ROLES.map((r) => {
              const active = role === r.title;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={styles.roleCard}
                  data-on={active || undefined}
                  onClick={() => selectRole(r.title)}
                >
                  <div className={styles.roleMeta}>
                    <span className="eyebrow">{r.location} · {r.type}</span>
                    <span className={styles.exp}>{r.experience}</span>
                  </div>
                  <strong className={styles.roleTitle}>{r.title}</strong>
                  <p className={styles.roleDesc}>{r.summary}</p>
                  <span className={styles.roleHint}>
                    {active ? 'Selected for application ✓' : 'Select position for form →'}
                  </span>
                </button>
              );
            })}
          </div>

          <Reveal delay={120} className={styles.applyBox}>
            <div>
              <span className="eyebrow">Application form</span>
              <h2 className={styles.applyTitle}>Apply directly via email or WhatsApp.</h2>
            </div>

            <form
              className={styles.form}
              onSubmit={(e) => {
                e.preventDefault();
                handleAction('whatsapp');
              }}
              noValidate
            >
              <label className={styles.field}>
                <span className="eyebrow">Position applying for *</span>
                <select
                  value={role}
                  onChange={(e) => selectRole(e.target.value)}
                  required
                  aria-required="true"
                  aria-invalid={!!err.role}
                >
                  <option value="">Select an open role</option>
                  {OPEN_ROLES.map((r) => (
                    <option key={r.id} value={r.title}>{r.title}</option>
                  ))}
                </select>
                {err.role && <span className={styles.err} role="alert">{err.role}</span>}
              </label>

              <div className={styles.row}>
                <label className={styles.field}>
                  <span className="eyebrow">Your name *</span>
                  <input
                    value={form.name}
                    onChange={setField('name')}
                    placeholder="Full name"
                    autoComplete="name"
                    required
                    aria-required="true"
                    aria-invalid={!!err.name}
                  />
                  {err.name && <span className={styles.err} role="alert">{err.name}</span>}
                </label>

                <label className={styles.field}>
                  <span className="eyebrow">Mobile number *</span>
                  <input
                    value={form.phone}
                    onChange={setField('phone')}
                    placeholder="+91 99999 99999"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    aria-required="true"
                    aria-invalid={!!err.phone}
                  />
                  {err.phone && <span className={styles.err} role="alert">{err.phone}</span>}
                </label>
              </div>

              <label className={styles.field}>
                <span className="eyebrow">Portfolio or LinkedIn link</span>
                <input
                  value={form.portfolio}
                  onChange={setField('portfolio')}
                  placeholder="Link to your portfolio or PDF drive"
                  type="url"
                  aria-invalid={!!err.portfolio}
                />
                {err.portfolio && <span className={styles.err} role="alert">{err.portfolio}</span>}
              </label>

              <label className={styles.field}>
                <span className="eyebrow">Experience & note *</span>
                <textarea
                  value={form.note}
                  onChange={setField('note')}
                  rows={3}
                  placeholder="Years of experience, design tools & current city"
                  required
                  aria-required="true"
                  aria-invalid={!!err.note}
                />
                {err.note && <span className={styles.err} role="alert">{err.note}</span>}
              </label>

              <div className={styles.actions}>
                <button
                  type="button"
                  className="btn btn-solid"
                  onClick={() => handleAction('mail')}
                >
                  Apply via Email <span>↗</span>
                </button>
                <button
                  type="submit"
                  className="btn btn-ghost"
                >
                  Send via WhatsApp <span>↗</span>
                </button>
              </div>

              {(actionLinks.mailUrl || actionLinks.waUrl) && (
                <p className={styles.ready}>
                  Application prepared for <b>{SITE.email}</b> —{' '}
                  {actionLinks.mailUrl && <a href={actionLinks.mailUrl}>open email client ↗</a>}
                  {actionLinks.mailUrl && actionLinks.waUrl && ' · '}
                  {actionLinks.waUrl && (
                    <a href={actionLinks.waUrl} target="_blank" rel="noreferrer">open WhatsApp ↗</a>
                  )}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
