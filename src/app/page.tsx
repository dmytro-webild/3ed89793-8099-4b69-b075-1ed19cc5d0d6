"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Award, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Muthoot FinCorp"
      button={{
        text: "Apply Now",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
      title="Gold Loans Built on Trust"
      description="Unlock the value of your gold with Muthoot FinCorp. Fast, secure, and transparent loan services tailored to your needs."
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/crumpled-up-golden-foil-background_23-2148846098.jpg",
          imageAlt: "gold coin isolated",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business-team-three-watching-presentation-pc-monitor-discussing-project-sitting-workplace-pointing-display-copy-space-business-meeting-concept_74855-11552.jpg",
          imageAlt: "banking consultation",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893449.jpg",
          imageAlt: "financial data growth",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/trust-word-scrabble-tiles_23-2148227724.jpg",
          imageAlt: "holding gold jewelry",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/nobody-office-with-3d-architecture-design-building-model-urban-project-empty-space-with-construction-print-blueprints-plans-property-development-sketch-technology_482257-37074.jpg",
          imageAlt: "modern office space",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="A Legacy of Financial Empowerment"
      description="With decades of expertise, we offer gold loans that empower millions of customers to meet their immediate financial needs with ease and integrity."
      metrics={[
        {
          value: "10M+",
          title: "Happy Customers",
        },
        {
          value: "4000+",
          title: "Branches Nationwide",
        },
        {
          value: "130+ Years",
          title: "Legacy",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/brokers-team-entrepreneur-discussing-real-estate-potential_482257-90947.jpg"
      imageAlt="financial team office"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Instant Disbursal",
          subtitle: "Get cash in minutes",
          category: "Speed",
          value: "99%",
        },
        {
          id: "f2",
          title: "Highest Security",
          subtitle: "Safety for your gold",
          category: "Trust",
          value: "100%",
        },
        {
          id: "f3",
          title: "Low Interest",
          subtitle: "Competitive rates for you",
          category: "Affordable",
          value: "8.5%",
        },
        {
          id: "f4",
          title: "Flexible Repayment",
          subtitle: "Pay on your terms",
          category: "Flexibility",
          value: "Yes",
        },
        {
          id: "f5",
          title: "Transparent Process",
          subtitle: "No hidden charges",
          category: "Integrity",
          value: "Clear",
        },
      ]}
      title="Why Choose Muthoot Gold Loan?"
      description="Experience superior service designed to prioritize your peace of mind."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: Award,
          title: "Brand Trust",
          value: "AAA+",
        },
        {
          id: "m2",
          icon: Shield,
          title: "Secure Vaults",
          value: "99.9%",
        },
        {
          id: "m3",
          icon: Zap,
          title: "Processing Time",
          value: "<10m",
        },
      ]}
      title="Our Impact at a Glance"
      description="Delivering excellence across our financial network."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Ramesh Kumar",
          handle: "@rameshk",
          testimonial: "The gold loan process was seamless. I got my funds within 30 minutes. Exceptional service!",
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-working-together-project_23-2149286159.jpg",
        },
        {
          id: "2",
          name: "Sunita Devi",
          handle: "@sunitad",
          testimonial: "Transparent charges and very courteous staff. Highly recommend Muthoot FinCorp.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-using-digital-device-while-meeting_23-2149085919.jpg",
        },
        {
          id: "3",
          name: "Anil Sharma",
          handle: "@anilsharma",
          testimonial: "Muthoot saved me during my urgent need. Their gold security is truly world-class.",
          imageSrc: "http://img.b2bpic.net/free-photo/three-businesspersons-desk_23-2147626400.jpg",
        },
        {
          id: "4",
          name: "Priya Reddy",
          handle: "@priyar",
          testimonial: "I have been a loyal customer for 5 years. Always prompt and professional.",
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-woman-sitting-speaking-with-male-colleagues-office-explaining-progress-business_482257-136338.jpg",
        },
        {
          id: "5",
          name: "Vikram Singh",
          handle: "@vikrams",
          testimonial: "Hassle-free loan experience. The best choice for gold loans today.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-happy-excited-business-leadership-smiling_482257-10514.jpg",
        },
      ]}
      title="Customer Success Stories"
      description="Real feedback from our valued clients across the country."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What documents are required?",
          content: "Just your ID proof, address proof, and the gold jewelry you wish to pledge.",
        },
        {
          id: "q2",
          title: "Is my gold safe?",
          content: "Absolutely. Your gold is stored in high-security, insured vaults.",
        },
        {
          id: "q3",
          title: "Can I prepay my loan?",
          content: "Yes, we allow pre-payment without any penalty charges.",
        },
      ]}
      title="Commonly Asked Questions"
      description="Everything you need to know about our gold loan process."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/technological-devices-with-statistics-documents_1232-485.jpg"
      imageAlt="Technological devices with statistics documents"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Get Started with a Gold Loan"
      description="Fill out the form below, and our team will reach out to you within an hour."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Full Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help?",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/young-successful-businessman-smiling-posing-with-crossed-arms-office_176420-913.jpg"
      imageAlt="tablet finance review"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Investors",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Disclaimers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Branch Locator",
              href: "#",
            },
            {
              label: "Help Center",
              href: "#",
            },
            {
              label: "Feedback",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Muthoot FinCorp Limited. All rights reserved."
      bottomRightText="Authorized Financial Services"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
