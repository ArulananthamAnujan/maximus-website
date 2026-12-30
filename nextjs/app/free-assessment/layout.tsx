/**
 * The ad landing page renders its own minimal header and footer, so the site
 * chrome is hidden here to keep the visitor on the form (plan, p.11).
 */
export default function FreeAssessmentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        body > header, body > footer, body > nav[aria-label="Mobile"] { display: none !important; }
        @media (max-width: 1023px) { body { padding-bottom: 0 !important; } }
      `}</style>
      {children}
    </>
  );
}
