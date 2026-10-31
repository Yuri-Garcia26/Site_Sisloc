import BrazilMap from '@/components/home/BrazilMap';
import CategoryMarquee from '@/components/home/CategoryMarquee';
import ContactCta from '@/components/home/ContactCta';
import Ecosystem from '@/components/home/Ecosystem';
import Faq from '@/components/home/Faq';
import GestaoCharts from '@/components/home/GestaoCharts';
import Hero from '@/components/home/Hero';
import HomeEffects from '@/components/home/HomeEffects';
import PhotoSplits from '@/components/home/PhotoSplits';
import Solutions from '@/components/home/Solutions';
import Stats from '@/components/home/Stats';
import Testimonials from '@/components/home/Testimonials';
import { JsonLd } from '@/components/seo/JsonLd';
import { pages } from '@/content/seo';
import { buildMetadata } from '@/lib/metadata';
import { localBusinessSchema, organizationSchema, websiteSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.home);

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={websiteSchema()} />
      <Hero />
      <Stats />
      <CategoryMarquee />
      <Ecosystem />
      <Solutions />
      <GestaoCharts />
      <PhotoSplits />
      <BrazilMap />
      <Testimonials />
      <Faq />
      <ContactCta />
      <HomeEffects />
    </>
  );
}
