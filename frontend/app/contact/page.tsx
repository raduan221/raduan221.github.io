import { ContactForm } from '@/components/ContactForm';

export const metadata = {
  title: 'Contact',
};

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-14">
      <h1 className="section-title">Contact</h1>
      <p className="mt-4 mb-8 text-zinc-300">Need a pentest, secure code review, or collaboration on tooling? Send a message.</p>
      <ContactForm />
    </section>
  );
}
