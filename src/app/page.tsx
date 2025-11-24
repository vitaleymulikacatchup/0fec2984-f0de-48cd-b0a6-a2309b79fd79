"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import AboutFeature from '@/components/sections/about/AboutFeature';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFour from '@/components/sections/testimonial/TestimonialCardFour';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Sparkles, Croissant, Heart, Clock, Users } from 'lucide-react';

export default function BakeryPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="medium"
      background="dotGrid"
      cardStyle="glass-flat"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="glass"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000206195-bsqlwk0c.jpg"
          logoAlt="Artisan Bakery Logo"
          brandName="Artisan Bakery"
          button={{
            text: "Order Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Freshly Baked Every Morning"
          description="Discover authentic Ukrainian pastries and artisan bread crafted with traditional recipes and premium ingredients"
          tag="Local Bakery"
          tagIcon={Sparkles}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000206955-845o7rqn.jpg"
          imageAlt="Fresh baked pastries and bread display"
          textPosition="bottom-left"
          showDimOverlay={true}
          showBlur={true}
          buttons={[
            {
              text: "Order Now",
              href: "contact"
            },
            {
              text: "View Menu",
              href: "about"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutFeature
          title="We craft every pastry with passion and tradition, bringing the authentic taste of Ukraine to your table. Our family recipe spans generations of baking excellence."
          features={[
            {
              icon: Croissant,
              title: "Traditional Recipes",
              description: "Using authentic Ukrainian baking methods passed down through generations, ensuring genuine flavor in every bite."
            },
            {
              icon: Heart,
              title: "Premium Ingredients",
              description: "Only the finest organic flour, fresh eggs, and butter sourced locally to guarantee the highest quality pastries."
            },
            {
              icon: Clock,
              title: "Fresh Daily",
              description: "Baked fresh every morning before dawn. Our pastries are never more than a few hours old when you enjoy them."
            },
            {
              icon: Users,
              title: "Community First",
              description: "Supporting local Ukrainian traditions and families. Every purchase helps sustain our community and craft."
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Pastries"
          description="Our most loved baked goods, handcrafted daily with traditional Ukrainian recipes"
          products={[
            {
              id: "1",
              name: "Butter Croissant",
              price: "250₴",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000207679-3o62eyhr.jpg",
              imageAlt: "Golden butter croissant"
            },
            {
              id: "2",
              name: "Artisan Sourdough",
              price: "180₴",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000208378-91ql0nyq.jpg",
              imageAlt: "Fresh artisan sourdough loaf"
            },
            {
              id: "3",
              name: "Chocolate Cake",
              price: "450₴",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000209251-r25olvij.jpg",
              imageAlt: "Rich chocolate cake slice"
            },
            {
              id: "4",
              name: "Glazed Donuts",
              price: "200₴",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000210010-0gbg7jwn.jpg",
              imageAlt: "Colorful glazed donuts"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          carouselMode="buttons"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFour
          title="What Our Customers Say"
          description="Real stories from people who love our baked goods"
          testimonials={[
            {
              id: "1",
              name: "Іванна Петренко",
              role: "Regular Customer",
              company: "Kyiv",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000211009-fcmi3r2y.jpg"
            },
            {
              id: "2",
              name: "Сергій Коваленко",
              role: "Café Owner",
              company: "Local Business",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000211622-w1mol3a6.jpg"
            },
            {
              id: "3",
              name: "Марія Яворська",
              role: "Event Planner",
              company: "Special Occasions",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000212173-htqtzt6y.jpg"
            },
            {
              id: "4",
              name: "Олег Василенко",
              role: "Food Enthusiast",
              company: "Community Member",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000213073-t17lgyvk.jpg"
            }
          ]}
          textboxLayout="default"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about our bakery and products"
          faqs={[
            {
              id: "1",
              title: "Do you offer delivery?",
              content: "Yes! We offer local delivery within Kyiv and surrounding areas. Orders placed before 10 AM are delivered same day. Contact us for delivery rates and schedules."
            },
            {
              id: "2",
              title: "Can you make custom orders?",
              content: "Absolutely! We specialize in custom orders for weddings, celebrations, and special events. Please contact us at least 3 days in advance."
            },
            {
              id: "3",
              title: "Do you use organic ingredients?",
              content: "Yes, we prioritize organic ingredients whenever possible. Our flour is organic and sourced locally. We use free-range eggs and real butter."
            },
            {
              id: "4",
              title: "What are your operating hours?",
              content: "Monday to Friday: 7 AM - 7 PM, Saturday: 8 AM - 6 PM, Sunday: 9 AM - 5 PM. We're closed on major holidays."
            },
            {
              id: "5",
              title: "Do you have gluten-free options?",
              content: "We offer a limited selection of gluten-free baked goods prepared in our separate area. Please inquire about current availability."
            },
            {
              id: "6",
              title: "How far in advance should I order?",
              content: "For regular items, just visit us anytime! For special orders and cakes, we recommend 3-7 days notice. Large orders need at least 2 weeks."
            }
          ]}
          animationType="smooth"
          textboxLayout="default"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Place Your Order"
          description="Contact us to order fresh pastries, schedule a delivery, or inquire about custom orders for your special event"
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Your Email",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "+380 (XX) XXX-XX-XX",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your order or special request...",
            rows: 5,
            required: true
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SiMkwDFagCJqdtr8SgryeO9Cj/uploaded-1764000213831-x0d8t559.jpg"
          imageAlt="Artisan baker preparing fresh pastries"
          mediaPosition="right"
          buttonText="Send Order Request"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Shop",
              items: [
                {
                  label: "Pastries",
                  href: "products"
                },
                {
                  label: "Bread & Loaves",
                  href: "products"
                },
                {
                  label: "Custom Orders",
                  href: "contact"
                },
                {
                  label: "Gift Cards",
                  href: "contact"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "FAQ",
                  href: "faq"
                },
                {
                  label: "Delivery Info",
                  href: "faq"
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Privacy Policy",
                  href: "#"
                },
                {
                  label: "Terms of Service",
                  href: "#"
                },
                {
                  label: "Return Policy",
                  href: "#"
                }
              ]
            }
          ]}
          copyrightText="© 2025 Artisan Bakery | Crafted with love in Ukraine"
        />
      </div>
    </ThemeProvider>
  );
}