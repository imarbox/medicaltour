"use client";
import { useState } from "react";
import Link from "next/link";

export default function TreatmentDetailPage({ params }: { params: { slug: string } }) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "doctor", label: "Doctor" },
    { id: "results", label: "Results" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold">
                <span className="text-black">salam</span>
                <span className="text-blue-400">health</span>
                <span className="text-blue-400 ml-1">👋</span>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600">Home</Link>
              <Link href="/treatments" className="text-gray-700 hover:text-blue-600">Treatments</Link>
              <Link href="/partners" className="text-gray-700 hover:text-blue-600">Care Partners</Link>
              <Link href="/packages" className="text-gray-700 hover:text-blue-600">Packages</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/signup" className="px-4 py-2 border border-blue-400 text-blue-600 rounded-lg hover:bg-blue-50">
                Sign Up
              </Link>
              <Link href="/login" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                Login
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Treatment Header */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left - Image/Video */}
            <div className="relative">
              <div className="relative h-96 lg:h-full">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1600&auto=format&fit=crop" 
                  alt="Hair Transplant Procedure"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <button className="bg-white/90 rounded-full p-4 hover:bg-white transition-colors">
                    <span className="text-2xl">▶️</span>
                  </button>
                </div>
              </div>
              {/* Thumbnail Images */}
              <div className="flex gap-2 mt-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-20 h-20 rounded-lg overflow-hidden">
                    <img 
                      src={`https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop&v=${i}`}
                      alt={`Thumbnail ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Treatment Info */}
            <div className="p-8">
              {/* Badges */}
              <div className="flex gap-2 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                  Medical Procedure
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  Verified
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Hair Transplant in Istanbul</h1>

              {/* Rating & Location */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className={star <= 4 ? "text-yellow-400" : "text-gray-300"}>⭐</span>
                    ))}
                  </div>
                  <span className="ml-2 text-gray-700">4.8</span>
                  <span className="ml-1 text-gray-500">(1254 Reviews)</span>
                </div>
                <span className="text-gray-600">•</span>
                <span className="text-gray-600">Istanbul, Turkey</span>
              </div>

              {/* Price */}
              <div className="text-3xl font-bold text-gray-900 mb-6">
                Starting from $2,800
              </div>

              {/* Package Details */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  All-inclusive package for FUE hair transplant procedure
                </h3>
                <div className="space-y-3">
                  {[
                    "Free consultation",
                    "Medications",
                    "Procedure cost",
                    "Aftercare support"
                  ].map((item) => (
                    <div key={item} className="flex items-center">
                      <span className="text-green-500 mr-3">✓</span>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability & Duration */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-sm text-gray-500">Next Available</div>
                  <div className="font-semibold text-gray-900">Sept 15, 2025</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Duration</div>
                  <div className="font-semibold text-gray-900">6-8 hours</div>
                </div>
              </div>

              {/* CTA Button */}
              <button className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors">
                Book Now
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Service Description */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Description</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Hair transplantation is a surgical technique that moves hair follicles from a part of the body called the 'donor site' to a bald or balding part of the body known as the recipient site.
                  </p>
                </div>

                {/* Procedure Details */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Procedure Details</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Our clinic specializes in the FUE (Follicular Unit Extraction) technique, which involves extracting individual hair follicles from the donor area and implanting them in the recipient area. This minimally invasive procedure leaves no linear scar and has a quicker recovery time compared to traditional methods.
                  </p>
                </div>

                {/* Who is Eligible */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Who is Eligible?</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Men and women experiencing pattern baldness</li>
                    <li>Individuals with stable hair loss</li>
                    <li>Patients with sufficient donor hair supply</li>
                    <li>Those in good general health</li>
                    <li>Individuals over 25 years of age (recommended)</li>
                  </ul>
                </div>

                {/* Expected Recovery Time */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Expected Recovery Time</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Most patients can return to work within 3-5 days after the procedure. The transplanted hair will fall out within 2-3 weeks, which is normal. New growth typically begins within 3-4 months, with significant results visible after 6-9 months. Full results can be expected after 12-18 months.
                  </p>
                </div>

                {/* Possible Risks & Side Effects */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Possible Risks & Side Effects</h3>
                  <p className="text-gray-700 mb-4">
                    While hair transplantation is generally safe, potential side effects may include:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Temporary swelling and discomfort</li>
                    <li>Scabbing in the treated areas</li>
                    <li>Temporary numbness</li>
                    <li>Shock loss (temporary loss of existing hair)</li>
                    <li>Infection (rare)</li>
                    <li>Scarring (minimal with FUE technique)</li>
                  </ul>
                </div>

                {/* Treatment Process */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Treatment Process</h3>
                  <div className="space-y-6">
                    {[
                      {
                        step: 1,
                        title: "Online Consultation",
                        description: "Submit your photos and medical history for evaluation. Our specialists will assess your case and determine if you're a suitable candidate for the procedure."
                      },
                      {
                        step: 2,
                        title: "Arrival & Pre-Treatment Check-up",
                        description: "Upon arrival in Istanbul, you'll be picked up from the airport and taken to your hotel. The next day, you'll visit the clinic for a comprehensive check-up and final planning of your procedure."
                      },
                      {
                        step: 3,
                        title: "Treatment Day",
                        description: "The procedure typically takes 6-8 hours. Local anesthesia is administered to ensure comfort. The surgeon extracts hair follicles from the donor area and implants them in the predetermined treatment area."
                      },
                      {
                        step: 4,
                        title: "Recovery & Follow-up",
                        description: "The day after your procedure, you'll return to the clinic for your first washing and receive detailed aftercare instructions. You'll typically stay in Istanbul for 2-3 days to allow for initial recovery."
                      }
                    ].map((item) => (
                      <div key={item.step} className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                          {item.step}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                          <p className="text-gray-700">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "doctor" && (
              <div className="text-center py-12">
                <p className="text-gray-500">Doctor information will be displayed here</p>
              </div>
            )}

            {activeTab === "results" && (
              <div className="text-center py-12">
                <p className="text-gray-500">Before & After results will be displayed here</p>
              </div>
            )}

            {activeTab === "faq" && (
              <div className="text-center py-12">
                <p className="text-gray-500">FAQ section will be displayed here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

