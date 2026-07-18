import React from 'react';

export default function Privacy() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h1 className="text-3xl font-bold text-[#0F1137] mb-6">Privacy Policy</h1>

                <div className="prose prose-blue max-w-none text-[#344054]">
                    <p className="mb-4 text-sm text-gray-500">Last updated: March 2, 2026</p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">1. Information We Collect</h2>
                    <p className="mb-4">
                        We collect information you provide directly to us when you create an account, build a profile,
                        submit a resume, post a job, or communicate with us. This includes your name, email address,
                        educational background, work experience, and any other information you choose to provide.
                    </p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">2. How We Use Your Information</h2>
                    <p className="mb-4">
                        We use the information we collect to provide, maintain, and improve our services, including:
                    </p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li>Matching job seekers with relevant job opportunities</li>
                        <li>Enabling employers to review candidate profiles and applications</li>
                        <li>Facilitating communication between users and companies through our messaging system</li>
                        <li>Fostering community engagement through forums and discussions</li>
                        <li>Personalizing your experience on FreCom</li>
                    </ul>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">3. Information Sharing and Disclosure</h2>
                    <p className="mb-4">
                        If you are a job seeker, your profile information and resume may be visible to registered companies
                        when you apply for a job or choose to make your public profile discoverable. We do not sell your
                        personal information to third parties.
                    </p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">4. Data Security</h2>
                    <p className="mb-4">
                        We take reasonable measures to help protect information about you from loss, theft, misuse and
                        unauthorized access, disclosure, alteration and destruction.
                    </p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">5. Contact Us</h2>
                    <p className="mb-4">
                        If you have any questions about this Privacy Policy, please contact us at support@frecom.com.
                    </p>
                </div>
            </div>
        </div>
    );
}
