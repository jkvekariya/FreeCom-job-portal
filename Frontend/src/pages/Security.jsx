import React from 'react';

export default function Security() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h1 className="text-3xl font-bold text-[#0F1137] mb-6">Security</h1>

                <div className="prose prose-blue max-w-none text-[#344054]">
                    <p className="mb-4 text-lg text-gray-700">
                        At FreCom, the security of your data is a top priority. We employ industry-standard practices
                        to protect your professional information and ensure a safe platform for both job seekers and companies.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 mb-8">
                        <div className="bg-blue-50/50 p-6 rounded-lg border border-blue-100">
                            <h3 className="text-lg font-semibold text-[#1A75E8] mb-3 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                Data Encryption
                            </h3>
                            <p className="text-sm">
                                All data transmitted between your browser and our servers is encrypted using Transport Layer
                                Security (TLS). Sensitive data, including passwords, is hashed and securely stored using bcrypt.
                            </p>
                        </div>

                        <div className="bg-blue-50/50 p-6 rounded-lg border border-blue-100">
                            <h3 className="text-lg font-semibold text-[#1A75E8] mb-3 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                Authentication
                            </h3>
                            <p className="text-sm">
                                We use secure JSON Web Tokens (JWT) for stateless, scalable, and secure session management.
                                API endpoints are protected by role-based access control (RBAC).
                            </p>
                        </div>

                        <div className="bg-blue-50/50 p-6 rounded-lg border border-blue-100">
                            <h3 className="text-lg font-semibold text-[#1A75E8] mb-3 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                                </svg>
                                Database Security
                            </h3>
                            <p className="text-sm">
                                Our PostgreSQL databases are isolated within private virtual networks. We use Prisma ORM which
                                helps prevent SQL injection attacks through parameterized queries.
                            </p>
                        </div>

                        <div className="bg-blue-50/50 p-6 rounded-lg border border-blue-100">
                            <h3 className="text-lg font-semibold text-[#1A75E8] mb-3 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                                Safe Uploads
                            </h3>
                            <p className="text-sm">
                                Resume and profile picture uploads are strictly validated for correct file types and size limits
                                before being securely processed and stored.
                            </p>
                        </div>
                    </div>

                    <h2 className="text-xl font-semibold text-[#0F1137] mt-8 mb-4">Reporting a Vulnerability</h2>
                    <p className="mb-4">
                        If you are a security researcher and believe you have found a vulnerability on FreCom, we encourage
                        you to report it to us immediately at security@frecom.com. We will investigate all legitimate
                        reports and do our best to quickly fix the problem.
                    </p>
                </div>
            </div>
        </div>
    );
}
