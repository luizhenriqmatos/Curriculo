import Link from "next/link";
export const metadata = { robots: { index: false, follow: true } };
export default function Page() { return <main className="legacy"><h1>Selected projects</h1><p>The portfolio has been reorganized around verified project evidence.</p><Link href="/en/#work">View projects →</Link></main>; }
