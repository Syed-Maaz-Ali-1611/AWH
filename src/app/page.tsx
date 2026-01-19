import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import ButtonSecondary from "@/shared/Button/ButtonSecondary";
import SectionClientSay from "@/components/SectionClientSay/SectionClientSay";
import Heading from "@/components/Heading/Heading";
import Image from "next/image";

function PageHome() {
  return (
    <div className="nc-PageHome relative overflow-hidden">
      {/* Hero Section with Company Introduction */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Welcome to <span className="text-primary-600 dark:text-primary-400">AWH</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8">
                Your trusted partner in global trade and commerce. With over 15 years of experience, 
                AWH specializes in seamless import and export solutions, connecting businesses worldwide 
                through reliable supply chain management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/import">
                  <ButtonPrimary sizeClass="px-8 py-3">Explore Import</ButtonPrimary>
                </Link>
                <Link href="/export">
                  <ButtonSecondary sizeClass="px-8 py-3">Discover Export</ButtonSecondary>
                </Link>
              </div>
            </div>
            <div className="relative">
            <Image
  src="https://i.pinimg.com/736x/fc/ab/70/fcab7025e570f2179f7ebb2c9eddb720.jpg"
  alt="Global Trade"
  width={700}
  height={500}
  priority
  className="rounded-2xl shadow-2xl object-cover"
/>

              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">150+</div>
                <div className="text-gray-600 dark:text-gray-400">Countries Covered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <Heading
            desc="Comprehensive solutions for your global trade needs"
            isCenter
          >
            Our Core Services
          </Heading>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Import Solutions</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Streamlined import processes with customs clearance, logistics management, 
                and quality assurance. We handle everything from sourcing to delivery.
              </p>
              <Link href="/import" className="inline-block mt-6 text-primary-600 dark:text-primary-400 font-medium">
                Learn more →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Export Services</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Comprehensive export support including documentation, compliance management, 
                and market analysis to help your products reach global markets successfully.
              </p>
              <Link href="/export" className="inline-block mt-6 text-primary-600 dark:text-primary-400 font-medium">
                Learn more →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Global Logistics</h3>
              <p className="text-gray-600 dark:text-gray-400">
                End-to-end logistics solutions with real-time tracking, warehousing, 
                and distribution network spanning across continents.
              </p>
              <Link href="/home-1" className="inline-block mt-6 text-primary-600 dark:text-primary-400 font-medium">
                Learn more →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose AWH Section */}
      <section className="py-20 lg:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="container">
          <Heading isCenter>
            Why Choose AWH?
          </Heading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {[
              {
                title: "15+ Years Experience",
                description: "Decades of expertise in global trade and supply chain management"
              },
              {
                title: "Global Network",
                description: "Established connections with partners in 150+ countries worldwide"
              },
              {
                title: "Customized Solutions",
                description: "Tailored strategies to meet specific business requirements"
              },
              {
                title: "Compliance Expertise",
                description: "In-depth knowledge of international trade regulations"
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-4">
                  {index === 0 && "15+"}
                  {index === 1 && "150+"}
                  {index === 2 && "100%"}
                  {index === 3 && "24/7"}
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-primary-50 dark:bg-gray-800">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Expand Your Business Globally?
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
              Let AWH handle your import and export needs with our proven expertise 
              and comprehensive solutions. Get in touch for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ButtonPrimary sizeClass="px-8 py-3">Get Free Consultation</ButtonPrimary>
              <ButtonSecondary sizeClass="px-8 py-3">Contact Sales</ButtonSecondary>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <div className="container py-20 lg:py-28">
        <SectionClientSay />
      </div>
    </div>
  );
}

export default PageHome;