import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import ButtonSecondary from "@/shared/Button/ButtonSecondary";
import Heading from "@/components/Heading/Heading";
import SectionSliderProductCard from "@/components/SectionSliderProductCard";
import { PRODUCTS } from "@/data/data";
import SectionClientSay from "@/components/SectionClientSay/SectionClientSay";
import Image from "next/image";

function ImportPage() {
  // Filter or create pink salt related products for import
  const pinkSaltProducts = [
    PRODUCTS[0],
    PRODUCTS[1],
    PRODUCTS[2],
    PRODUCTS[3],
    PRODUCTS[4],
  ].map(product => ({
    ...product,
    name: product.name.includes("Salt") ? product.name : `Premium ${product.name} Salt`,
  }));

  return (
    <div className="nc-PageHome relative overflow-hidden">
      {/* Hero Section for Pink Salt Import */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-r from-pink-50 to-rose-50 dark:from-gray-900 dark:to-pink-900/20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 rounded-full text-sm font-medium mb-4">
                Premium Quality Import
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Import <span className="text-pink-600 dark:text-pink-400">Pink Salt</span> from the Finest Sources
              </h1>
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8">
                AWH specializes in importing premium Himalayan pink salt, Khewra salt, and other mineral-rich salts 
                from Pakistans finest mines. We ensure quality, authenticity, and timely delivery to your doorstep.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/home-1?category=pink-salt">
                  <ButtonPrimary sizeClass="px-8 py-3" className="bg-pink-600 hover:bg-pink-700">
                    Browse Pink Salt Products
                  </ButtonPrimary>
                </Link>
                <ButtonSecondary sizeClass="px-8 py-3">
                  Request Sample
                </ButtonSecondary>
              </div>
            </div>
            <div className="relative">
              <Image
  src="https://images.unsplash.com/photo-1587332066588-d1787e5e29c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  alt="Himalayan Pink Salt"
  width={1000}
  height={700}
  priority
  className="rounded-2xl shadow-2xl object-cover"
/>


              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold text-pink-600 dark:text-pink-400">84+</div>
                <div className="text-gray-600 dark:text-gray-400">Minerals Contained</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Pink Salt We Import */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <Heading
            desc="We source various types of pink salt for different applications"
            isCenter
          >
            Our Pink Salt Varieties
          </Heading>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-pink-100 dark:border-pink-900/30">
              <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-pink-600 dark:text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Himalayan Pink Salt</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Pure, unrefined salt mined from ancient sea beds in the Himalayan mountains. 
                Rich in 84+ essential minerals and trace elements.
              </p>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li>✓ Food Grade & Edible</li>
                <li>✓ Bath Salt & Spa Grade</li>
                <li>✓ Lamp & Candle Grade</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-pink-100 dark:border-pink-900/30">
              <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-pink-600 dark:text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.2 6.5 10.266a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Khewra Rock Salt</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Sourced from the worlds second largest salt mine in Khewra, Pakistan. 
                Known for its therapeutic properties and beautiful natural color.
              </p>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li>✓ Construction Grade</li>
                <li>✓ Industrial Applications</li>
                <li>✓ Decorative Pieces</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-pink-100 dark:border-pink-900/30">
              <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-pink-600 dark:text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Pink Salt Products</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Finished products made from pink salt including lamps, tiles, 
                cooking blocks, and health & wellness products.
              </p>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li>✓ Salt Lamps & Candles</li>
                <li>✓ Cooking Slabs & Tiles</li>
                <li>✓ Spa & Bath Products</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pink Salt Products */}
      <section className="py-20 lg:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="container">
          <Heading
            desc="Browse our premium pink salt collection"
            isCenter
          >
            Featured Pink Salt Products
          </Heading>
          
          <div className="mt-12">
            <SectionSliderProductCard
              data={pinkSaltProducts}
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/home-1?category=pink-salt">
              <ButtonPrimary sizeClass="px-8 py-3" className="bg-pink-600 hover:bg-pink-700">
                View All Pink Salt Products
              </ButtonPrimary>
            </Link>
          </div>
        </div>
      </section>

      {/* Import Process */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <Heading
            desc="Our streamlined import process ensures quality and timely delivery"
            isCenter
          >
            How We Import Pink Salt
          </Heading>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16">
            {[
              {
                step: "01",
                title: "Sourcing & Selection",
                description: "We source directly from certified mines in Pakistan, ensuring authenticity"
              },
              {
                step: "02",
                title: "Quality Inspection",
                description: "Each batch undergoes rigorous quality checks and lab testing"
              },
              {
                step: "03",
                title: "Processing & Packaging",
                description: "Custom processing and export-grade packaging as per requirements"
              },
              {
                step: "04",
                title: "Shipping & Delivery",
                description: "Global logistics with real-time tracking and customs clearance"
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 mx-auto bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-pink-600 dark:text-pink-400">{item.step}</span>
                </div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <div className="container py-20 lg:py-28">
        <SectionClientSay />
      </div>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-pink-50 dark:bg-pink-900/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Start Importing Premium Pink Salt Today
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
              Join hundreds of satisfied importers who trust AWH for authentic, 
              high-quality pink salt. Request samples or place your first order.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ButtonPrimary sizeClass="px-8 py-3" className="bg-pink-600 hover:bg-pink-700">
                Request Quote
              </ButtonPrimary>
              <ButtonSecondary sizeClass="px-8 py-3">
                Contact Import Specialist
              </ButtonSecondary>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ImportPage;