import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import ButtonSecondary from "@/shared/Button/ButtonSecondary";
import Heading from "@/components/Heading/Heading";
import SectionSliderProductCard from "@/components/SectionSliderProductCard";
import { SPORT_PRODUCTS } from "@/data/data";
import SectionClientSay from "@/components/SectionClientSay/SectionClientSay";
import Image from "next/image";


function ExportPage() {
  // Create pink salt ornament and product data
  const pinkSaltOrnaments = [
    { ...SPORT_PRODUCTS[0], name: "Hand-carved Pink Salt Lamp" },
    { ...SPORT_PRODUCTS[1], name: "Himalayan Salt Tea Light Holder" },
    { ...SPORT_PRODUCTS[2], name: "Natural Pink Salt Candle" },
    { ...SPORT_PRODUCTS[3], name: "Salt Crystal Night Light" },
    { ...SPORT_PRODUCTS[4], name: "Decorative Salt Bowl Set" },
  ].map(product => ({
    ...product,
    description: product.description.replace("sport", "pink salt"),
  }));

  return (
    <div className="nc-PageHome relative overflow-hidden">
      {/* Hero Section for Pink Salt Export */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-gray-900 dark:to-amber-900/20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full text-sm font-medium mb-4">
                Global Export Solutions
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Export <span className="text-amber-600 dark:text-amber-400">Pink Salt Products</span> Worldwide
              </h1>
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8">
                AWH connects Pakistani pink salt artisans and manufacturers with global markets. 
                From raw salt to finished ornaments, we handle everything from production to doorstep delivery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/home-1?category=pink-salt-ornaments">
                  <ButtonPrimary sizeClass="px-8 py-3" className="bg-amber-600 hover:bg-amber-700">
                    Browse Salt Ornaments
                  </ButtonPrimary>
                </Link>
                <ButtonSecondary sizeClass="px-8 py-3">
                  Become an Exporter
                </ButtonSecondary>
              </div>
            </div>
            <div className="relative">
           <Image
  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  alt="Pink Salt Ornaments"
  width={1000}
  height={700}
  priority
  className="rounded-2xl shadow-2xl object-cover"
/>

              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">50+</div>
                <div className="text-gray-600 dark:text-gray-400">Countries Exported To</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Export Products Categories */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <Heading
            desc="From raw materials to finished decorative pieces"
            isCenter
          >
            What We Export
          </Heading>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-amber-100 dark:border-amber-900/30">
              <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-amber-600 dark:text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Raw Pink Salt</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Bulk export of unprocessed pink salt crystals, rocks, and blocks 
                for various industrial and commercial applications.
              </p>
              <div className="mt-4">
                <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-sm mr-2 mb-2">Food Grade</span>
                <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-sm mr-2 mb-2">Industrial</span>
                <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-sm mb-2">Spa Grade</span>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-amber-100 dark:border-amber-900/30">
              <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-amber-600 dark:text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Salt Ornaments</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Handcrafted decorative items including lamps, candle holders, 
                sculptures, and home decor pieces made from pink salt.
              </p>
              <div className="mt-4">
                <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-sm mr-2 mb-2">Lamps</span>
                <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-sm mr-2 mb-2">Candles</span>
                <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-sm mb-2">Sculptures</span>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-amber-100 dark:border-amber-900/30">
              <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Wellness Products</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Therapeutic products including bath salts, cooking slabs, 
                inhalers, and spa products made from mineral-rich pink salt.
              </p>
              <div className="mt-4">
                <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-sm mr-2 mb-2">Bath Salts</span>
                <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-sm mr-2 mb-2">Cooking Slabs</span>
                <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-sm mb-2">Spa Products</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Salt Ornaments */}
      <section className="py-20 lg:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="container">
          <Heading
            desc="Handcrafted decorative pieces from authentic pink salt"
            isCenter
          >
            Featured Salt Ornaments
          </Heading>
          
          <div className="mt-12">
            <SectionSliderProductCard
              data={pinkSaltOrnaments}
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/home-1?category=pink-salt-ornaments">
              <ButtonPrimary sizeClass="px-8 py-3" className="bg-amber-600 hover:bg-amber-700">
                View All Salt Ornaments
              </ButtonPrimary>
            </Link>
          </div>
        </div>
      </section>

      {/* Export Benefits */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <Heading
            desc="Why export pink salt products through AWH"
            isCenter
          >
            Export Benefits
          </Heading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {[
              {
                icon: "🌍",
                title: "Global Market Access",
                description: "Access to buyers in 50+ countries through our established network"
              },
              {
                icon: "📦",
                title: "Complete Logistics",
                description: "End-to-end export handling including documentation and shipping"
              },
              {
                icon: "🏭",
                title: "Quality Assurance",
                description: "Quality control at every stage from sourcing to shipment"
              },
              {
                icon: "💼",
                title: "Business Support",
                description: "Market insights, pricing strategies, and buyer matching"
              }
            ].map((item, index) => (
              <div key={index} className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Process */}
      <section className="py-20 lg:py-28 bg-amber-50 dark:bg-amber-900/10">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Heading isCenter>
              Simple 4-Step Export Process
            </Heading>
            
            <div className="mt-12 space-y-8">
              {[
                {
                  step: "1",
                  title: "Product Registration",
                  description: "Register your pink salt products with specifications, pricing, and MOQ"
                },
                {
                  step: "2",
                  title: "Quality Certification",
                  description: "Get your products certified and approved for international standards"
                },
                {
                  step: "3",
                  title: "Buyer Matching",
                  description: "We match your products with verified international buyers"
                },
                {
                  step: "4",
                  title: "Order Fulfillment",
                  description: "We handle packaging, documentation, shipping, and payment"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mr-6">
                    <span className="text-amber-600 dark:text-amber-400 font-bold">{item.step}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Export Pink Salt Products?
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
              Join our network of successful pink salt exporters. 
              Let us help you reach global markets with your products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ButtonPrimary sizeClass="px-8 py-3" className="bg-amber-600 hover:bg-amber-700">
                Register as Exporter
              </ButtonPrimary>
              <ButtonSecondary sizeClass="px-8 py-3">
                Download Export Guide
              </ButtonSecondary>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ExportPage;