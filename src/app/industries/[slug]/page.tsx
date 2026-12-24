import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getIndustryContent, getAllIndustries } from '@/lib/content';
import Container from '@/components/ui/Container';

import Link from 'next/link';


interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const industries = await getAllIndustries();
  return industries.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustryContent(slug);

  if (!industry) {
    return {
      title: 'Industry Not Found',
    };
  }

  return {
    alternates: { canonical: `https://chicagocommercialcleaner.com/industries/${slug}/` },
    title: `${industry.frontmatter.title} | Walkthrough Checklist`,
    description: slug === 'restaurants'
      ? 'Compare restaurant cleaning quotes in Chicago. Check dining rooms, restrooms, kitchen equipment and closing duties before the walkthrough.'
      : industry.frontmatter.description,
  };
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = await getIndustryContent(slug);

  if (!industry) {
    notFound();
  }

  const { frontmatter } = industry;
  const scopes: Record<string, string[]> = {
    "offices": [
        "Mark desks that should be left untouched and list shared desks separately.",
        "Count kitchenettes and identify who refills soap and paper products.",
        "Compare the price for nightly trash removal with the price for full floor care."
    ],
    "medical-facilities": [
        "Separate waiting areas and administrative offices from clinical spaces.",
        "Ask the facility lead to specify approved products and restricted rooms.",
        "Confirm in writing who handles regulated waste and which tasks are excluded."
    ],
    "restaurants": [
        "List dining rooms, restrooms and kitchen zones separately.",
        "Identify equipment that only kitchen staff should move or clean.",
        "Agree on the handoff between the closing shift and the cleaning crew."
    ],
    "warehouses": [
        "Map pedestrian areas, loading bays and vehicle lanes separately.",
        "Record floor surfaces and aisle widths before comparing equipment charges.",
        "Set access windows with the shift supervisor."
    ],
    "retail-stores": [
        "Separate front glass and entrance mats from sales floor care.",
        "Mark display fixtures that staff must move.",
        "Price fitting rooms and checkout counters separately for peak trading days."
    ],
    "schools-universities": [
        "Count classrooms and restrooms by building.",
        "Separate daily tasks from work during school breaks.",
        "Record access restrictions for labs and student records areas."
    ],
    "gyms-fitness-centers": [
        "Count shower stalls and lockers separately from workout areas.",
        "Specify who wipes equipment between sessions.",
        "Ask how the proposal accounts for late classes and peak locker room use."
    ],
    "churches-religious-facilities": [
        "Map worship spaces, offices and shared dining rooms.",
        "List items that should only be handled by designated staff.",
        "Compare recurring service with separate event cleanup rates."
    ]
};
  return <Container>
    <article className="mx-auto max-w-3xl py-16 text-slate-800">
      <Link className="underline" href="/industries/">All industries</Link>
      <h1 className="mt-6 text-4xl font-bold">{frontmatter.h1}</h1>
      <p className="mt-4 text-lg">{scopes[slug][0]} Give each bidder the same room list so you can compare their proposals.</p>
      <h2 className="mt-8 text-2xl font-bold">What to check on your walkthrough</h2>
      <ul className="list-disc pl-6 my-6">{scopes[slug].slice(1).map(item => <li key={item} className="my-2">{item}</li>)}</ul>
      <p>Ask for a written breakdown of visits per week, work per visit and separate charges. Use the <Link className="underline" href="/pricing/">monthly cost calculator</Link> to compare quotes.</p>
      <Link href="/get-a-quote/" className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-3 text-white">Request a cleaning quote</Link>
    </article>
  </Container>
}
