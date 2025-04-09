import HeroSection from '~/components/sections/HeroSection';
import ContactFormSection from '~/components/sections/ContactFormSection';
import RecentBlogSection from '~/components/sections/RecentBlogSection';

export default function About() {
  return (
    <div>
      <HeroSection
        heading="Contact us"
        backgroundImage="/Images/Contact_Hero_Img.webp"
      />
      <ContactFormSection />
      <RecentBlogSection />
    </div>
  );
}
