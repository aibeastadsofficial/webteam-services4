import {
  getSiteSettings,
  listProjects,
  listServices,
  listTeam,
  listTestimonials,
} from "@/lib/db";
import { AgencyJsonLd } from "@/components/seo/AgencyJsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import { OrangeTransitionSection } from "@/components/sections/OrangeTransitionSection";
import { ParticleFutureSection } from "@/components/sections/ParticleFutureSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { GrowthDashboardSection } from "@/components/sections/GrowthDashboardSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSiteSettings();
  const services = listServices();
  const projects = listProjects();
  const testimonials = listTestimonials();
  const team = listTeam();

  return (
    <>
      <AgencyJsonLd settings={settings} services={services} />
      <HeroSection settings={settings} />
      <ServicesCarouselSection services={services} />
      <OrangeTransitionSection />
      <ParticleFutureSection />
      <ProjectsSection projects={projects} />
      <AboutSection team={team} compact />
      <WhyChooseUsSection />
      <TechnologiesSection compact />
      <ProcessSection compact />
      <GrowthDashboardSection />
      <TestimonialsSection testimonials={testimonials} />
      <ContactSection settings={settings} services={services} />
    </>
  );
}
