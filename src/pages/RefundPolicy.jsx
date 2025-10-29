import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-6 shadow-2xl"
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 bg-clip-text text-transparent">
              Refund Policy
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-4">
              Your satisfaction is our priority
            </p>

            <p className="text-sm text-gray-500">
              Last updated: October 17, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            {/* Overview */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At Flarelax, we strive to provide the best hosting services possible. We understand that sometimes 
                things don't work out as planned. This Refund Policy outlines the terms and conditions under which 
                refunds are processed for our various services.
              </p>
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                <p className="text-sm text-gray-700">
                  <strong>Money-Back Guarantee:</strong> We offer a 30-day money-back guarantee on most shared 
                  hosting plans. Terms and conditions apply.
                </p>
              </div>
            </div>

            {/* 30-Day Money Back Guarantee */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg border-2 border-green-200 p-8 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">30-Day Money-Back Guarantee</h2>
                  <p className="text-green-700 font-semibold">Risk-free trial for shared hosting</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                We're confident you'll love our shared hosting services. If you're not completely satisfied within 
                the first 30 days, we'll refund your hosting fees—no questions asked.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 border border-green-200">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Eligible Services
                  </h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Shared Hosting Plans</li>
                    <li>• WordPress Hosting</li>
                    <li>• Reseller Hosting</li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-4 border border-green-200">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Non-Eligible Services
                  </h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Domain Registrations</li>
                    <li>• SSL Certificates</li>
                    <li>• Setup/Migration Fees</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Service-Specific Refund Policies */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Service-Specific Refund Policies</h2>
              
              <div className="space-y-6">
                {/* VPS Hosting */}
                <div className="border-l-4 border-purple-500 pl-6 py-3 bg-purple-50 rounded-r-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">VPS Hosting</h3>
                  <p className="text-gray-700 mb-2">
                    <strong>Refund Period:</strong> 7 days from activation
                  </p>
                  <p className="text-sm text-gray-600">
                    VPS hosting plans are eligible for a refund within 7 days of activation. Refunds are prorated 
                    based on unused time. Setup fees are non-refundable.
                  </p>
                </div>

                {/* Dedicated Servers */}
                <div className="border-l-4 border-pink-500 pl-6 py-3 bg-pink-50 rounded-r-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Dedicated Servers</h3>
                  <p className="text-gray-700 mb-2">
                    <strong>Refund Period:</strong> 72 hours from activation
                  </p>
                  <p className="text-sm text-gray-600">
                    Dedicated server refunds must be requested within 72 hours of activation. Due to the dedicated 
                    nature of the resource, setup fees and configuration charges are non-refundable.
                  </p>
                </div>

                {/* Game Hosting */}
                <div className="border-l-4 border-blue-500 pl-6 py-3 bg-blue-50 rounded-r-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Game Server Hosting</h3>
                  <p className="text-gray-700 mb-2">
                    <strong>Refund Period:</strong> 48 hours from activation
                  </p>
                  <p className="text-sm text-gray-600">
                    Game server hosting (Minecraft, CS:GO, etc.) is eligible for refund within 48 hours. 
                    Custom configurations and mod installations are non-refundable.
                  </p>
                </div>

                {/* Nextcloud Hosting */}
                <div className="border-l-4 border-cyan-500 pl-6 py-3 bg-cyan-50 rounded-r-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Nextcloud Hosting</h3>
                  <p className="text-gray-700 mb-2">
                    <strong>Refund Period:</strong> 7 days from activation
                  </p>
                  <p className="text-sm text-gray-600">
                    Nextcloud hosting plans are refundable within 7 days. Storage migration fees and 
                    custom domain setup charges are non-refundable.
                  </p>
                </div>

                {/* Domain Names */}
                <div className="border-l-4 border-red-500 pl-6 py-3 bg-red-50 rounded-r-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Domain Names & SSL</h3>
                  <p className="text-gray-700 mb-2">
                    <strong>Refund Policy:</strong> Non-refundable
                  </p>
                  <p className="text-sm text-gray-600">
                    Domain registrations, transfers, renewals, and SSL certificates are non-refundable due to 
                    the costs incurred from our registrar partners at the time of purchase.
                  </p>
                </div>
              </div>
            </div>

            {/* How to Request a Refund */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Request a Refund</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Follow these simple steps to request a refund:
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    1
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">Login to Your Account</h3>
                    <p className="text-sm text-gray-600">Access your Flarelax customer portal using your credentials</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    2
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">Open a Support Ticket</h3>
                    <p className="text-sm text-gray-600">Navigate to Support → Create Ticket and select "Billing & Refunds"</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">Provide Details</h3>
                    <p className="text-sm text-gray-600">Include your order number, service name, and reason for refund</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    4
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">Wait for Processing</h3>
                    <p className="text-sm text-gray-600">Our team will review and process your request within 3-5 business days</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Processing Time:</strong> Refunds are typically processed within 5-7 business days. 
                  The time it takes for the refund to appear in your account depends on your payment provider.
                </p>
              </div>
            </div>

            {/* Refund Processing */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Refund Processing</h2>
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-gray-900">Payment Method</h3>
                  </div>
                  <p className="text-sm text-gray-600">Refunds are issued to the original payment method used for purchase</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-gray-900">Processing Time</h3>
                  </div>
                  <p className="text-sm text-gray-600">3-5 business days for approval, 5-10 days for funds to reflect in your account</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-gray-900">Partial Refunds</h3>
                  </div>
                  <p className="text-sm text-gray-600">For annual plans, refunds are prorated based on unused service time</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-gray-900">Confirmation</h3>
                  </div>
                  <p className="text-sm text-gray-600">You'll receive an email confirmation once your refund is processed</p>
                </div>
              </div>
            </div>

            {/* Non-Refundable Items */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Non-Refundable Items</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                The following items and fees are non-refundable under any circumstances:
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Domain Registrations & Transfers</h3>
                    <p className="text-sm text-gray-600">All domain-related purchases including registrations, transfers, and renewals</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">SSL Certificates</h3>
                    <p className="text-sm text-gray-600">All SSL certificate purchases and renewals</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Setup & Migration Fees</h3>
                    <p className="text-sm text-gray-600">One-time setup fees, migration services, and custom configurations</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Third-Party Services</h3>
                    <p className="text-sm text-gray-600">Any third-party services, licenses, or software purchased through us</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Promotional Services</h3>
                    <p className="text-sm text-gray-600">Services purchased at promotional or discounted rates</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cancellation Policy */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Cancellation Policy</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You can cancel your services at any time from your customer portal:
              </p>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <h3 className="font-bold text-gray-900 mb-1">Immediate Cancellation</h3>
                  <p className="text-sm text-gray-600">Service terminates immediately. No refund for remaining time (unless within refund period)</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <h3 className="font-bold text-gray-900 mb-1">End of Billing Cycle</h3>
                  <p className="text-sm text-gray-600">Service remains active until the end of your current billing period</p>
                </div>
              </div>
            </div>

            {/* Abuse & Fraudulent Refunds */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Abuse & Fraudulent Refunds</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We reserve the right to deny refund requests that we determine to be fraudulent or abusive, including:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Multiple refund requests across different accounts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Violation of our Terms of Service or Acceptable Use Policy</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Service abuse or excessive resource consumption</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Chargebacks filed without contacting our support team first</span>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg border border-green-200 p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Help?</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                If you have questions about our refund policy or need assistance with a refund request, 
                our support team is here to help:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold text-gray-900">billing@flarelax.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-semibold text-gray-900">+91 1800-123-4567</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Contact Support
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RefundPolicy;
