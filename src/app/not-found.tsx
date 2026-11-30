import Link from "next/link";
import type {Metadata} from "next";
export const metadata:Metadata={title:"Page not found",description:"This page could not be found. Return to Adhyayan Tiwari’s portfolio to explore projects and experience."};
export default function NotFound(){return <main id="main" className="container notfound"><div className="eyebrow copper">404 / LOST IN THE LAB</div><h1>That page<br/>was <em>not found.</em></h1><p>Check the address for a typo, or return home to find projects and contact information.</p><Link className="button-primary" href="/">BACK HOME ↗</Link></main>}
