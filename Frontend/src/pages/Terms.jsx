import React from 'react';

export default function Terms() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h1 className="text-3xl font-bold text-[#0F1137] mb-6">Terms of Service</h1>

                <div className="prose prose-blue max-w-none text-[#344054]">
                    <p className="mb-4 text-sm text-gray-500">Effective Date: March 2, 2026</p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">1. Acceptance of Terms</h2>
                    <p className="mb-4">
                        By accessing or using the FreCom platform, you agree to be bound by these Terms of Service and
                        our Privacy Policy. If you do not agree to these terms, please do not use our services.
                    </p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">2. User Accounts</h2>
                    <p className="mb-4">
                        You must provide accurate and complete information when creating an account. You are responsible
                        for maintaining the confidentiality of your account credentials and for all activities that occur
                        under your account.
                    </p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">3. Use of Services</h2>
                    <h3 className="text-lg font-medium text-[#0F1137] mt-4 mb-2">Job Seekers:</h3>
                    <p className="mb-4">
                        You may use FreCom to search for jobs, build your resume, apply to openings, and participate in
                        the community. You agree that all information in your profile and applications is truthful.
                    </p>

                    <h3 className="text-lg font-medium text-[#0F1137] mt-4 mb-2">Companies/Employers:</h3>
                    <p className="mb-4">
                        You may use FreCom to post job openings, search for candidates, and communicate with applicants.
                        You agree to comply with all applicable employment laws and ensure all job postings represent bona
                        fide employment opportunities.
                    </p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">4. Community Guidelines</h2>
                    <p className="mb-4">
                        When participating in FreCom's community forums, peer reviews, or messaging systems, you agree to
                        interact respectfully. We reserve the right to remove content or suspend accounts that violate our
                        guidelines, including hate speech, harassment, spam, or misleading information.
                    </p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">5. Intellectual Property</h2>
                    <p className="mb-4">
                        The service and its original content, features, and functionality are owned by FreCom and are
                        protected by international copyright, trademark, and other intellectual property laws.
                    </p>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">6. Modification of Terms</h2>
                    <p className="mb-4">
                        We reserve the right to modify these terms at any time. We will provide notice of any material
                        changes by posting the new terms on the site or sending you an email.
                    </p>
                </div>
            </div>
        </div>
    );
}
