import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Usage Terms',
  description: 'Usage terms for a private internal Etsy seller operations tool.',
  openGraph: {
    title: 'Usage Terms | Private Etsy POD Operations Dashboard',
    description: 'Usage terms for a private internal Etsy seller operations tool.',
  },
};

export default function TermsPage() {
  return (
    <div className="policy">
      <section className="page-intro" aria-labelledby="terms-title">
        <div className="eyebrow">Usage Terms</div>
        <h1 id="terms-title">Usage Terms</h1>
        <p className="lead">A simple usage statement for a private internal seller operations project.</p>
      </section>

      <section className="card">
        <h2>Private internal tool</h2>
        <p>
          This project is a private internal tool intended only for the owner’s own Etsy shop operations. It is not offered
          as a public service, does not provide public signup, and is not a customer-facing storefront.
        </p>
      </section>

      <section className="card">
        <h2>No operational guarantees</h2>
        <p>
          The tool is intended to support monitoring and manual review. It does not provide guarantees about Etsy sales,
          revenue, delivery times, production timelines, tracking availability, or fulfilment outcomes.
        </p>
      </section>

      <section className="card">
        <h2>Marketplace and fulfilment responsibilities</h2>
        <p>
          Etsy remains the marketplace of record. The print-on-demand partner remains responsible for production and
          fulfilment according to its own terms. The seller remains responsible for complying with Etsy policies,
          production partner disclosure, customer service, refunds, replacements, and listing accuracy.
        </p>
      </section>
    </div>
  );
}
