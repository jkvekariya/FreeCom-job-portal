const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Helper: Get abbreviation for month number
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Helper: Format relative time
function timeAgo(date) {
    const now = new Date();
    const diff = Math.floor((now - new Date(date)) / 1000);
    if (diff < 60) return `${diff} second${diff !== 1 ? "s" : ""} ago`;
    const mins = Math.floor(diff / 60);
    if (mins < 60) return `${mins} minute${mins !== 1 ? "s" : ""} ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} hour${hrs !== 1 ? "s" : ""} ago`;
    const days = Math.floor(hrs / 24);
    return `${days} day${days !== 1 ? "s" : ""} ago`;
}

// Helper: Build last-6-months monthly buckets as { name: "Jan", count: 0 }[]
function buildMonthBuckets() {
    const buckets = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        buckets.push({ year: d.getFullYear(), month: d.getMonth(), name: MONTH_NAMES[d.getMonth()], count: 0 });
    }
    return buckets;
}

// Helper: Fill buckets from a list of { createdAt } records
function fillBuckets(buckets, records) {
    const filled = buckets.map((b) => ({ ...b }));
    for (const rec of records) {
        const d = new Date(rec.createdAt);
        const bucket = filled.find((b) => b.year === d.getFullYear() && b.month === d.getMonth());
        if (bucket) bucket.count++;
    }
    return filled;
}

// GET /api/admin/dashboard
exports.getDashboardStats = async (req, res) => {
    try {
        const now = new Date();
        const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

        // Aggregate counts
        const [totalUsers, totalCompanies, activeJobs, totalApplications] = await Promise.all([
            prisma.user.count(),
            prisma.company.count(),
            prisma.job.count(),
            prisma.application.count(),
        ]);

        // Monthly data for charts (last 6 months)
        const [recentUsers, recentJobs] = await Promise.all([
            prisma.user.findMany({
                where: { createdAt: { gte: sixMonthsAgo } },
                select: { createdAt: true },
            }),
            prisma.job.findMany({
                where: { createdAt: { gte: sixMonthsAgo } },
                select: { createdAt: true },
            }),
        ]);

        const userBuckets = fillBuckets(buildMonthBuckets(), recentUsers);
        const jobBuckets = fillBuckets(buildMonthBuckets(), recentJobs);

        // Merge into a single series for the chart: [{ name, users, jobs }]
        const growthData = userBuckets.map((ub, i) => ({
            name: ub.name,
            users: ub.count,
            jobs: jobBuckets[i].count,
        }));

        // Previous-month comparison for trend indicators
        const thisMonthUsers = userBuckets[5].count;
        const prevMonthUsers = userBuckets[4].count;
        const thisMonthJobs = jobBuckets[5].count;
        const prevMonthJobs = jobBuckets[4].count;

        const userChange = prevMonthUsers > 0
            ? `${thisMonthUsers >= prevMonthUsers ? "+" : ""}${(((thisMonthUsers - prevMonthUsers) / prevMonthUsers) * 100).toFixed(1)}%`
            : thisMonthUsers > 0 ? "+100%" : "0%";

        const jobChange = prevMonthJobs > 0
            ? `${thisMonthJobs >= prevMonthJobs ? "+" : ""}${(((thisMonthJobs - prevMonthJobs) / prevMonthJobs) * 100).toFixed(1)}%`
            : thisMonthJobs > 0 ? "+100%" : "0%";

        res.json({
            stats: {
                totalUsers,
                totalCompanies,
                activeJobs,
                totalApplications,
                userChange,
                jobChange,
            },
            growthData,
        });
    } catch (err) {
        console.error("Admin dashboard error:", err);
        res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
};

// GET /api/admin/activities
exports.getRecentActivities = async (req, res) => {
    try {
        const limit = 15; // fetch extra so merged list gives 10 after sort

        const [users, companies, jobs, applications] = await Promise.all([
            prisma.user.findMany({
                orderBy: { createdAt: "desc" },
                take: limit,
                select: { id: true, userName: true, email: true, createdAt: true },
            }),
            prisma.company.findMany({
                orderBy: { createdAt: "desc" },
                take: limit,
                select: { id: true, companyName: true, email: true, createdAt: true },
            }),
            prisma.job.findMany({
                orderBy: { createdAt: "desc" },
                take: limit,
                select: { id: true, title: true, companyName: true, createdAt: true },
            }),
            prisma.application.findMany({
                orderBy: { createdAt: "desc" },
                take: limit,
                select: { id: true, createdAt: true, user: { select: { userName: true } }, job: { select: { title: true } } },
            }),
        ]);

        const activities = [
            ...users.map((u) => ({
                id: `user-${u.id}`,
                type: "user",
                emoji: "👤",
                title: "New User Registered",
                subtitle: u.userName || u.email,
                createdAt: u.createdAt,
                timeAgo: timeAgo(u.createdAt),
                badge: "User",
                badgeColor: "blue",
            })),
            ...companies.map((c) => ({
                id: `company-${c.id}`,
                type: "company",
                emoji: "🏢",
                title: "New Company Registered",
                subtitle: c.companyName || c.email,
                createdAt: c.createdAt,
                timeAgo: timeAgo(c.createdAt),
                badge: "Company",
                badgeColor: "purple",
            })),
            ...jobs.map((j) => ({
                id: `job-${j.id}`,
                type: "job",
                emoji: "💼",
                title: "New Job Posted",
                subtitle: `${j.title} at ${j.companyName}`,
                createdAt: j.createdAt,
                timeAgo: timeAgo(j.createdAt),
                badge: "Job",
                badgeColor: "orange",
            })),
            ...applications.map((a) => ({
                id: `app-${a.id}`,
                type: "application",
                emoji: "📋",
                title: "New Application Submitted",
                subtitle: `${a.user?.userName || "Someone"} applied for ${a.job?.title || "a job"}`,
                createdAt: a.createdAt,
                timeAgo: timeAgo(a.createdAt),
                badge: "Application",
                badgeColor: "green",
            })),
        ];

        // Sort by most recent and return top 10
        activities.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        res.json({ activities: activities.slice(0, 10) });
    } catch (err) {
        console.error("Admin activities error:", err);
        res.status(500).json({ error: "Failed to fetch recent activities" });
    }
};

// GET /api/admin/users?search=
exports.getUsers = async (req, res) => {
    try {
        const { search = "" } = req.query;
        const where = {};
        if (search) {
            where.OR = [
                { userName: { contains: search, mode: "insensitive" } },
                { email: { contains: search, mode: "insensitive" } },
            ];
        }

        const users = await prisma.user.findMany({
            where,
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                userName: true,
                email: true,
                position: true,
                currentCompany: true,
                createdAt: true,
                _count: { select: { applications: true } },
            },
        });

        const formatted = users.map((u) => ({
            id: u.id,
            name: u.userName,
            email: u.email,
            role: u.position || "Job Seeker",
            company: u.currentCompany || null,
            applications: u._count.applications,
            joined: new Date(u.createdAt).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric",
            }),
            status: "Active",
        }));

        res.json({ users: formatted, total: formatted.length });
    } catch (err) {
        console.error("Admin getUsers error:", err);
        res.status(500).json({ error: "Failed to fetch users" });
    }
};

// GET /api/admin/users/:id
exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await prisma.user.findUnique({
            where: { id },
            include: {
                applications: {
                    orderBy: { createdAt: "desc" },
                    include: {
                        job: {
                            select: {
                                id: true,
                                title: true,
                                companyName: true
                            }
                        }
                    }
                }
            }
        });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const formattedApplications = user.applications.map(app => ({
            id: app.id,
            job: app.job?.title || "Unknown Job",
            company: app.job?.companyName || "Unknown Company",
            status: app.status,
            date: new Date(app.createdAt).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric",
            })
        }));

        res.json({
            user: {
                id: user.id,
                name: user.userName,
                email: user.email,
                phone: user.phone || "N/A",
                role: user.position || "Job Seeker",
                status: "Active", // Placeholder
                joined: new Date(user.createdAt).toLocaleDateString("en-US", {
                    month: "short", day: "numeric", year: "numeric",
                }),
                location: user.location || "N/A",
                bio: user.about || "No bio provided.",
                experience: user.experience || "No experience details provided.",
                skills: user.programmingLanguages ? user.programmingLanguages.split(",").map(s => s.trim()).filter(Boolean) : [],
                applications: formattedApplications
            }
        });
    } catch (err) {
        console.error("Admin getUserById error:", err);
        res.status(500).json({ error: "Failed to fetch user details" });
    }
};

// GET /api/admin/companies?search=
exports.getCompanies = async (req, res) => {
    try {
        const { search = "" } = req.query;
        const where = {};
        if (search) {
            where.OR = [
                { companyName: { contains: search, mode: "insensitive" } },
                { industry: { contains: search, mode: "insensitive" } },
                { location: { contains: search, mode: "insensitive" } },
            ];
        }

        const companies = await prisma.company.findMany({
            where,
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                companyName: true,
                email: true,
                industry: true,
                location: true,
                size: true,
                createdAt: true,
                _count: { select: { jobs: true } },
            },
        });

        const formatted = companies.map((c) => ({
            id: c.id,
            name: c.companyName,
            email: c.email,
            industry: c.industry || "N/A",
            location: c.location || "N/A",
            size: c.size || null,
            jobs: c._count.jobs,
            status: "Verified",
            joined: new Date(c.createdAt).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric",
            }),
        }));

        res.json({ companies: formatted, total: formatted.length });
    } catch (err) {
        console.error("Admin getCompanies error:", err);
        res.status(500).json({ error: "Failed to fetch companies" });
    }
};

// GET /api/admin/companies/:id
exports.getCompanyById = async (req, res) => {
    try {
        const { id } = req.params;
        const company = await prisma.company.findUnique({
            where: { id },
            include: {
                jobs: {
                    orderBy: { createdAt: "desc" },
                    include: {
                        _count: { select: { applications: true } }
                    }
                }
            }
        });

        if (!company) {
            return res.status(404).json({ error: "Company not found" });
        }

        const formattedJobs = company.jobs.map(j => ({
            id: j.id,
            title: j.title,
            type: j.type || "Full Time",
            location: j.location || (j.isRemote ? "Remote" : "N/A"),
            posted: timeAgo(j.createdAt),
            applicants: j._count.applications,
            status: "Active" // Simplified status for admin view
        }));

        res.json({
            company: {
                id: company.id,
                name: company.companyName,
                industry: company.industry || "N/A",
                location: company.location || "N/A",
                website: company.website || null,
                email: company.email,
                phone: company.contactNumber || "N/A",
                status: "Verified", // Placeholder for now as schema doesn't have status
                founded: company.founded || "N/A",
                size: company.size || "N/A",
                about: company.about || "No description provided.",
                logo: company.logo || null
            },
            jobs: formattedJobs
        });
    } catch (err) {
        console.error("Admin getCompanyById error:", err);
        res.status(500).json({ error: "Failed to fetch company details" });
    }
};

// GET /api/admin/analytics
exports.getAnalytics = async (req, res) => {
    try {
        const now = new Date();
        const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

        const [
            totalUsers, totalCompanies, totalJobs, totalApplications,
            recentUsers, recentCompanies, recentJobs, recentApplications,
            allCompanies
        ] = await Promise.all([
            prisma.user.count(),
            prisma.company.count(),
            prisma.job.count(),
            prisma.application.count(),
            prisma.user.findMany({ where: { createdAt: { gte: sixMonthsAgo } }, select: { createdAt: true } }),
            prisma.company.findMany({ where: { createdAt: { gte: sixMonthsAgo } }, select: { createdAt: true } }),
            prisma.job.findMany({ where: { createdAt: { gte: sixMonthsAgo } }, select: { createdAt: true } }),
            prisma.application.findMany({ where: { createdAt: { gte: sixMonthsAgo } }, select: { createdAt: true } }),
            prisma.company.findMany({ select: { industry: true } }),
        ]);

        const userBuckets = fillBuckets(buildMonthBuckets(), recentUsers);
        const companyBuckets = fillBuckets(buildMonthBuckets(), recentCompanies);
        const jobBuckets = fillBuckets(buildMonthBuckets(), recentJobs);
        const appBuckets = fillBuckets(buildMonthBuckets(), recentApplications);

        // Monthly growth series
        const growthData = userBuckets.map((ub, i) => ({
            name: ub.name,
            users: ub.count,
            companies: companyBuckets[i].count,
            jobs: jobBuckets[i].count,
            applications: appBuckets[i].count,
        }));

        // Industry distribution from companies
        const industryMap = {};
        for (const c of allCompanies) {
            const key = c.industry || "Other";
            industryMap[key] = (industryMap[key] || 0) + 1;
        }
        const industryData = Object.entries(industryMap)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6)
            .map(([name, value]) => ({ name, value }));

        // Application status distribution
        const appStatuses = await prisma.application.groupBy({
            by: ["status"],
            _count: { id: true },
        });
        const statusData = appStatuses.map((s) => ({
            name: s.status,
            value: s._count.id,
        }));

        res.json({
            overview: { totalUsers, totalCompanies, totalJobs, totalApplications },
            growthData,
            industryData,
            statusData,
        });
    } catch (err) {
        console.error("Admin analytics error:", err);
        res.status(500).json({ error: "Failed to fetch analytics" });
    }
};

// GET /api/admin/jobs?search=
exports.getJobs = async (req, res) => {
    try {
        const { search = "" } = req.query;
        const where = {};
        if (search) {
            where.OR = [
                { title: { contains: search, mode: "insensitive" } },
                { companyName: { contains: search, mode: "insensitive" } },
                { location: { contains: search, mode: "insensitive" } },
            ];
        }

        const jobs = await prisma.job.findMany({
            where,
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                title: true,
                companyName: true,
                location: true,
                type: true,
                isRemote: true,
                status: true,
                createdAt: true,
                _count: { select: { applications: true } },
            },
        });

        const formatted = jobs.map((j) => ({
            id: j.id,
            title: j.title,
            company: j.companyName,
            location: j.location || "N/A",
            type: j.isRemote ? "Remote" : (j.type || "Full Time"),
            applicants: j._count.applications,
            status: j.status,
            posted: timeAgo(j.createdAt),
            postedDate: new Date(j.createdAt).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric",
            }),
        }));

        res.json({ jobs: formatted, total: formatted.length });
    } catch (err) {
        console.error("Admin getJobs error:", err);
        res.status(500).json({ error: "Failed to fetch jobs" });
    }
};

// PATCH /api/admin/jobs/:id/status
exports.updateJobStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ error: "Status is required" });
        }

        const job = await prisma.job.update({
            where: { id },
            data: { status },
        });

        res.json({ message: `Job status updated to ${status}`, job });
    } catch (err) {
        console.error("Admin updateJobStatus error:", err);
        res.status(500).json({ error: "Failed to update job status" });
    }
};
