import Link from 'next/link';

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="eyebrow">Static project information</div>
        <h1 id="hero-title">Private Etsy POD Operations Dashboard</h1>
        <p className="lead">
          A private internal tool for monitoring my own Etsy print-on-demand shop, listings, orders, fulfilment status,
          and operational exceptions.
        </p>
        <div className="actions" aria-label="Project policy links">
          <Link className="button primary" href="/privacy">View Privacy Policy</Link>
          <Link className="button" href="/terms">View Usage Terms</Link>
        </div>
      </section>

      <section className="grid" aria-label="Project scope">
        <article className="card">
          <h2>What this project does</h2>
          <p>
            This project is designed for a single shop owner. The operational dashboard may help monitor Etsy shop
            activity, review listing information, check order status, follow production and tracking status, and identify
            fulfilment exceptions that need manual attention.
          </p>
          <p>
            The workflow is human-in-the-loop. It is intended to organize shop administration tasks for the seller rather
            than fully automate selling decisions.
          </p>
        </article>

        <article className="card muted">
          <h2>What this project does not do</h2>
          <ul className="icon-list">
            {[
              'It is not a public marketplace.',
              'It is not a customer-facing shop.',
              'It does not sell products directly.',
              'It does not process payments.',
              'It does not replace Etsy or the print-on-demand fulfilment provider.',
              'It does not automatically publish or modify listings without human review.',
              'It does not sell, share, or broker customer data.',
            ].map((item) => (
              <li key={item}><CheckIcon /><span>{item}</span></li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section card" aria-labelledby="api-use-title">
        <h2 id="api-use-title">Intended Etsy API use</h2>
        <p>Etsy API access is intended only for the owner’s own Etsy shop. The app may use Etsy API access for:</p>
        <ul>
          <li>Reading shop and listing information.</li>
          <li>Reading order and transaction information.</li>
          <li>Monitoring fulfilment-related status.</li>
          <li>Helping identify operational exceptions such as missing tracking, delayed fulfilment, or listing issues.</li>
          <li>Supporting manual review and shop administration by the shop owner.</li>
        </ul>
      </section>

      <section className="grid section" aria-label="Data and oversight principles">
        <article className="card">
          <h2>Data handling principles</h2>
          <p>
            Data access is limited to what is needed for shop operations. Customer and order data is used only for order
            monitoring and fulfilment administration. Data is not sold, used for advertising, or made public. Access to
            the real dashboard is private and restricted to the shop owner.
          </p>
        </article>
        <article className="card">
          <h2>Human oversight</h2>
          <p>
            The project is designed to assist, not replace, the seller. Listing changes, customer service decisions,
            refunds, replacements, and fulfilment exception decisions should remain human-reviewed.
          </p>
        </article>
      </section>
    </>
  );
}
