import AboutSection from "@/components/home/AboutSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Hero from "@/components/home/Hero";
import NewsletterSection from "@/components/home/NewsletterSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import Image from "next/image";

export default function Home() {
  return (
    <main>
     <Hero/>
     <CategorySection/>
     <FeaturedProducts/>
     <WhyChooseSection/>
     <AboutSection/>
     <NewsletterSection/>
    </main>
  );
}
