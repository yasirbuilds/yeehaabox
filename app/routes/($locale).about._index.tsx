import HeroSection from '~/components/sections/HeroSection';
import AboutSection from '~/components/sections/AboutSection';
import SideBySideSection from '~/components/sections/SideBySideSection';
import RecentBlogSection from '~/components/sections/RecentBlogSection';
import TestimonialsSection from '~/components/sections/TestimonialSection';

export default function About() {
  return (
    <div>
      <HeroSection
        heading="About"
        backgroundImage="/Images/About_Hero_Img.webp"
      />
      <AboutSection
        leftImage="/Images/About_Image_02.webp"
        rightImage="/Images/About_Image_01.webp"
        showButton={false}
      />
      <SideBySideSection />
      <RecentBlogSection />
      <TestimonialsSection />
    </div>
  );
}
