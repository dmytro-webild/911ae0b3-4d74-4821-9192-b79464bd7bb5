"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Award, Mic, Monitor, Shield, Target, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="medium"
        background="grid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Elysium Gaming"
      button={{
        text: "Launch Project",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="ELYSIUM"
      description="We don't just participate in esports—we dominate the digital arena. Partner with the elite for unparalleled agency services."
      buttons={[
        {
          text: "Explore Services",
          href: "#services",
        },
        {
          text: "Request Consultation",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-empty-soccer-stadium-with-fantasy-dreamy-sky_23-2151563050.jpg?_wi=1",
          imageAlt: "Esports arena atmosphere",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-adult-teaching-elderly-person-about-degital-devicer_23-2149212026.jpg?_wi=1",
          imageAlt: "Gaming gear concept",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/traffic-tunnel_1359-9.jpg?_wi=1",
          imageAlt: "Speed and focus graphic",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-illuminated-neon-gaming-desk-setup-with-3d-glasses_23-2149529356.jpg",
          imageAlt: "Premium headset",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-white-keyboard-desk_23-2149680267.jpg",
          imageAlt: "Gaming keyboard",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/gaming-setup-with-headphones-chair_23-2149829124.jpg",
          imageAlt: "Custom PC rig",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About Elysium"
      title="Architects of Victory"
      description="Founded by industry veterans, Elysium bridges the gap between raw talent and sustained esports excellence."
      subdescription="We specialize in team management, athlete development, and premium brand partnerships that define the future of gaming."
      icon={Award}
      imageSrc="http://img.b2bpic.net/free-photo/designer-work-office_158595-1208.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Elite Talent Scouting",
          description: "Cutting-edge analytical tools for finding the next superstars.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/geometric-abstract-background-technology-concept-connecting-dots-design_53876-153353.jpg",
          },
          items: [
            {
              icon: Shield,
              text: "Data-driven scouting",
            },
            {
              icon: Zap,
              text: "Rapid verification",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/view-empty-soccer-stadium-with-fantasy-dreamy-sky_23-2151563050.jpg?_wi=2",
          imageAlt: "fiber optic cables dark",
        },
        {
          title: "Performance Analytics",
          description: "Deep-dive metrics for continuous athlete improvement.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/sales-assistant-planning-business-charts-digital-laptop-working-with-e-commerce-e-shopping-management-company-office-manager-using-statistics-develop-creative-project_482257-39076.jpg",
          },
          items: [
            {
              icon: TrendingUp,
              text: "Live KPI tracking",
            },
            {
              icon: Target,
              text: "Precision goal setting",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/young-adult-teaching-elderly-person-about-degital-devicer_23-2149212026.jpg?_wi=2",
          imageAlt: "fiber optic cables dark",
        },
        {
          title: "Creative Content Lab",
          description: "Premium production for players and partner brands.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/composer-getting-ready-recording-session-his-home-studio_482257-121288.jpg",
          },
          items: [
            {
              icon: Mic,
              text: "High-def production",
            },
            {
              icon: Monitor,
              text: "Content distribution",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/traffic-tunnel_1359-9.jpg?_wi=2",
          imageAlt: "fiber optic cables dark",
        },
      ]}
      title="Unrivaled Agency Edge"
      description="Comprehensive support systems designed to maximize player potential and brand reach."
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Junior Athlete Program",
          price: "$1,500/mo",
          imageSrc: "http://img.b2bpic.net/free-photo/designer-using-3d-printer_23-2150941994.jpg",
        },
        {
          id: "p2",
          name: "Full Agency Management",
          price: "$5,000/mo",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-seat-gamers_23-2149746581.jpg",
        },
        {
          id: "p3",
          name: "Brand Partnership Growth",
          price: "$8,500/mo",
          imageSrc: "http://img.b2bpic.net/free-photo/view-computer-monitor-display_23-2150757325.jpg",
        },
        {
          id: "p4",
          name: "Elite Pro Support",
          price: "$12,000/mo",
          imageSrc: "http://img.b2bpic.net/free-photo/gamer-learning-play-game-by-looking-online-guide-mockup-cellphone_482257-121605.jpg",
        },
        {
          id: "p5",
          name: "Strategic Media Buy",
          price: "$2,500/mo",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-white-keyboard-with-lights_23-2149680276.jpg",
        },
        {
          id: "p6",
          name: "Org Development",
          price: "$15,000/mo",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-tech-setup-with-nvme-ssd_58702-17245.jpg",
        },
      ]}
      title="Agency Service Tiers"
      description="Scalable engagement tiers to suit athletes, organizations, and brand partners."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Impact by Numbers"
      tag="Performance Stats"
      metrics={[
        {
          id: "m1",
          value: "150+",
          description: "Pro players managed",
        },
        {
          id: "m2",
          value: "2.5M",
          description: "Global reach",
        },
        {
          id: "m3",
          value: "45%",
          description: "Avg. ranking growth",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Game Changer",
          quote: "Elysium transformed my career trajectory within months.",
          name: "Sarah J.",
          role: "Pro Gamer",
          imageSrc: "http://img.b2bpic.net/free-photo/gamer-glasses-is-sitting-chair-while-pretty-girl-behide-his-back-is-smiling-camera_613910-21684.jpg",
        },
        {
          id: "2",
          title: "Exceptional Support",
          quote: "Their analytical approach to performance is unmatched.",
          name: "Michael C.",
          role: "Content Lead",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cute-smiling-young-social-media-content-creator-girl-records-video-digital-camera_1258-281817.jpg",
        },
        {
          id: "3",
          title: "Top Tier",
          quote: "The team at Elysium is professional and driven.",
          name: "David R.",
          role: "Tech Lead",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-entrepreneur-satisfied-with-own-success_1163-5474.jpg",
        },
        {
          id: "4",
          title: "The Gold Standard",
          quote: "My organization thrives because of their guidance.",
          name: "Elena K.",
          role: "CEO",
          imageSrc: "http://img.b2bpic.net/free-photo/man-having-fun-gaming-laughing-with-friends_482257-116059.jpg",
        },
        {
          id: "5",
          title: "Unmatched Growth",
          quote: "They understand the market better than anyone else.",
          name: "Mark L.",
          role: "Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-solving-startup-problems-with-laptop-archived-documents-looking-annual-statistics-report-find-issue-young-analyst-reviewing-papers-executive-strategy-plan_482257-65811.jpg",
        },
      ]}
      title="Trusted by Titans"
      description="Hear what the industry leaders have to say about the Elysium advantage."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How do I get scouted?",
          content: "Fill out our contact form with your portfolio links and recent stats.",
        },
        {
          id: "q2",
          title: "What games do you specialize in?",
          content: "We cover all major titles including FPS, MOBA, and Battle Royale.",
        },
        {
          id: "q3",
          title: "Do you offer brand development?",
          content: "Yes, full brand design and marketing management is part of our standard service.",
        },
      ]}
      title="Your Questions, Answered"
      description="Clear answers for aspiring talent and prospective partners."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Join the Elite"
      description="Ready to escalate? Contact us for a strategic consultation."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help you?",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/happy-little-girl-influencer-recording-video-chatting-with-fans_482257-76808.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      logoText="ELYSIUM"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
