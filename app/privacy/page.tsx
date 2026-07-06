import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for a private internal Etsy seller operations tool.',
  openGraph: {
    title: 'Privacy Policy | Private Etsy POD Operations Dashboard',
    description: 'Privacy policy for a private internal Etsy seller operations tool.',
  },
};

const sections = [
  {
    title: 'Overview',
    body: 'This privacy policy describes a private internal Etsy seller operations tool used by the shop owner to monitor and administer their own Etsy print-on-demand shop. The app is not available for public user registration.',
  },
  {
    title: 'Data the app may access',
    body: 'The app may access Etsy shop data, listing data, order and transaction data, fulfilment-related data, customer shipping or contact details where necessary for order administration, and tracking or status information.',
  },
  {
    title: 'How data is used',
    body: 'Data is used only to help the shop owner operate their own Etsy shop, monitor orders, identify exceptions, and manage fulfilment administration. Examples include reviewing listing issues, checking production status, and finding orders that may need manual follow-up.',
  },
  {
    title: 'How data is not used',
    body: 'Data is not sold, rented, shared for advertising, used to build public profiles, used for unrelated marketing, or made public. The app does not operate as a marketplace, customer-facing shop, or customer-data resale product.',
  },
  {
    title: 'Data sharing',
    body: 'Data is not sold or brokered. Information may be viewed by the shop owner for shop administration and may be used with Etsy and the applicable print-on-demand fulfilment provider as needed to administer orders under their respective terms.',
  },
  {
    title: 'Data retention',
    body: 'Operational data should be retained only for as long as needed to support shop administration, fulfilment monitoring, exception review, recordkeeping, or compliance with applicable platform and provider obligations.',
  },
  {
    title: 'Security',
    body: 'Access to the operational dashboard is private and restricted to the shop owner. The public website is informational only and does not collect visitor data, provide login, make API calls, or expose API keys or environment variables.',
  },
  {
    title: 'User access',
    body: 'The app is intended for the owner’s own Etsy shop operations only. It is not offered as a public service and does not provide public accounts, public signup, or shared customer access.',
  },
  {
    title: 'Contact',
    body: 'Contact: [your email address]',
  },
];

export default function PrivacyPage() {
  return (
    <div className="policy">
      <section className="page-intro" aria-labelledby="privacy-title">
        <div className="eyebrow">Privacy Policy</div>
        <h1 id="privacy-title">Privacy Policy</h1>
        <p className="lead">A clear privacy statement for a private internal Etsy seller operations tool.</p>
      </section>
      {sections.map((section) => (
        <section className="card" key={section.title} aria-labelledby={`${section.title.toLowerCase().replaceAll(' ', '-')}-title`}>
          <h2 id={`${section.title.toLowerCase().replaceAll(' ', '-')}-title`}>{section.title}</h2>
          <p>{section.body}</p>
        </section>
      ))}
    </div>
  );
}
