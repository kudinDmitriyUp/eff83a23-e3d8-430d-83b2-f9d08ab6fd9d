"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import ProductCardSix from '@/components/sections/product/ProductCardSix';
import MediaGridAbout from '@/components/sections/about/MediaGridAbout';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="large"
      sizing="smallSizeLargeTitles"
      background="noiseDiagonalGradient"
      cardStyle="outline-light"
      primaryButtonStyle="neon-glow-border"
      secondaryButtonStyle="solid"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="AutoHub"
          button={{
            text: "Book Test Drive",
            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Find Your Perfect Car Today"
          description="Explore our premium selection of quality vehicles. From luxury sedans to powerful SUVs, we have the right car for you."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806869521-0wq5y2iy.jpg"
          imageAlt="Premium luxury car"
          frameStyle="card"
          buttons={[
            {
              text: "View Inventory",
              href: "#featured-cars"
            },
            {
              text: "Schedule Test Drive",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="featured-cars" data-section="featured-cars">
        <ProductCardSix
          title="Featured Inventory"
          description="Browse our latest collection of premium vehicles carefully selected for quality and value"
          products={[
            {
              id: "1",
              name: "2024 Red Sports Car",
              price: "$65,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806870373-p8kd02cx.jpg",
              imageAlt: "Red sports car"
            },
            {
              id: "2",
              name: "2024 Black Luxury Sedan",
              price: "$55,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806871298-kggbuuz8.jpg",
              imageAlt: "Black luxury sedan"
            },
            {
              id: "3",
              name: "2023 Silver Premium SUV",
              price: "$48,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806872091-eui8qmep.jpg",
              imageAlt: "Silver premium SUV"
            },
            {
              id: "4",
              name: "2024 Blue Sedan",
              price: "$42,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806872693-rncyp34q.jpg",
              imageAlt: "Blue sedan"
            },
            {
              id: "5",
              name: "2023 White Sports Coupe",
              price: "$58,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806873503-ttaqadjv.jpg",
              imageAlt: "White sports coupe"
            },
            {
              id: "6",
              name: "2024 Gray Crossover",
              price: "$45,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806874370-h0g763kb.jpg",
              imageAlt: "Gray crossover vehicle"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="about" data-section="about">
        <MediaGridAbout
          title="Your Trusted Auto Dealership Since 2010"
          description="With over a decade of experience, AutoHub has earned the trust of thousands of satisfied customers. We pride ourselves on offering quality vehicles, transparent pricing, and exceptional customer service. Our expert team is dedicated to finding you the perfect car and making your buying experience smooth and enjoyable."
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806876139-qiw6o8px.jpg",
              imageAlt: "AutoHub dealership showroom"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806875254-4qddjew0.jpg",
              imageAlt: "Professional AutoHub team"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806870373-p8kd02cx.jpg",
              imageAlt: "Premium inventory selection"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806871298-kggbuuz8.jpg",
              imageAlt: "Quality vehicles on display"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806872091-eui8qmep.jpg",
              imageAlt: "Diverse car selection"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806872693-rncyp34q.jpg",
              imageAlt: "Customer-approved vehicles"
            }
          ]}
          imagePosition="right"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Happy Customers"
          description="Read what our satisfied clients say about their experience with AutoHub"
          testimonials={[
            {
              id: "1",
              name: "James Miller",
              role: "Car Buyer",
              testimonial: "AutoHub made my car buying experience effortless. The team was knowledgeable and transparent about everything. I found exactly what I was looking for within my budget!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806876817-5eoaiqiq.jpg",
              imageAlt: "James Miller"
            },
            {
              id: "2",
              name: "Sarah Chen",
              role: "First-Time Buyer",
              testimonial: "I was nervous about buying my first car, but the AutoHub team walked me through every step. Professional, friendly, and genuinely caring about getting me the right vehicle.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806877630-c0jgmv1g.jpg",
              imageAlt: "Sarah Chen"
            },
            {
              id: "3",
              name: "Michael Thompson",
              role: "Returning Customer",
              testimonial: "This is my third car purchase from AutoHub. They never disappoint. Always fair pricing, quality vehicles, and service you can trust. Highly recommend!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806878497-41wn752g.jpg",
              imageAlt: "Michael Thompson"
            },
            {
              id: "4",
              name: "Emily Rodriguez",
              role: "SUV Owner",
              testimonial: "Found the perfect family SUV at AutoHub. The staff was patient and answered all my questions. Best dealership experience I've had!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806879081-sqrfy1l1.jpg",
              imageAlt: "Emily Rodriguez"
            },
            {
              id: "5",
              name: "David Kim",
              role: "Luxury Car Buyer",
              testimonial: "Excellent selection of luxury vehicles and knowledgeable staff. AutoHub treats you like family, not just another customer. Very impressed!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806879574-uiv5cj1j.jpg",
              imageAlt: "David Kim"
            },
            {
              id: "6",
              name: "Lisa Anderson",
              role: "Trade-in Customer",
              testimonial: "Great experience from start to finish. Fair trade-in value on my old car and found a perfect replacement. AutoHub is the real deal!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765806880324-55uxd2ax.jpg",
              imageAlt: "Lisa Anderson"
            }
          ]}
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to drive home your dream car? Contact us today to schedule a test drive or get more information about our inventory."
          animationType="entrance-slide"
          buttons={[
            {
              text: "Schedule Test Drive",
              href: "mailto:info@autohub.com"
            },
            {
              text: "View Inventory",
              href: "#featured-cars"
            }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "#about"
                },
                {
                  label: "Our Inventory",
                  href: "#featured-cars"
                },
                {
                  label: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Services",
              items: [
                {
                  label: "Buy a Car",
                  href: "#featured-cars"
                },
                {
                  label: "Test Drive",
                  href: "#contact"
                },
                {
                  label: "Trade-In",
                  href: "#contact"
                },
                {
                  label: "Financing",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Privacy Policy",
                  href: "/privacy"
                },
                {
                  label: "Terms of Service",
                  href: "/terms"
                }
              ]
            }
          ]}
          copyrightText="© 2025 AutoHub. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}