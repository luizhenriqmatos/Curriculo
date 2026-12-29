import Link from "next/link";
export const metadata = { robots: { index: false, follow: true } };
export default function Page() { return <main className="legacy"><h1>Contact</h1><p>Find my verified professional profiles.</p><Link href="/en/#contact">Get in touch →</Link></main>; }
