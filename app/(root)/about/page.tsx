import Link from "next/link";
export const metadata = { robots: { index: false, follow: true } };
export default function Page() { return <main className="legacy"><h1>About Luiz</h1><p>Learn about my engineering focus and current projects.</p><Link href="/en/#focus">View profile →</Link></main>; }
