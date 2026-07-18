const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('Clearing existing data...');
    await prisma.communityVote.deleteMany();
    await prisma.communityComment.deleteMany();
    await prisma.communityPost.deleteMany();
    await prisma.application.deleteMany();
    await prisma.job.deleteMany();
    await prisma.company.deleteMany();
    await prisma.user.deleteMany();

    const hardcodedUserIds = [
        "dfd7532b-2421-455c-b91a-6c3882a7b968",
        "218a7d52-5592-479c-907d-f8bc64ca05db",
        "dd257102-51d3-42be-8982-62e2e50e8012",
        "6970eb86-070d-435f-87bd-6afb5d947032"
    ];

    console.log('Seeding 15 realistic Indian users...');
    const userNames = [
        "Aarav Sharma", "Ananya Iyer", "Ishan Patel", "Saanvi Gupta", "Arjun Reddy",
        "Diya Malhotra", "Rohan Verma", "Kavya Nair", "Aditya Deshmukh", "Zara Khan",
        "Sai Teja", "Meera Joshi", "Vikram Singh", "Priya Banerjee", "Rahul Kapoor"
    ];

    const locations = [
        "Visakhapatnam, Andhra Pradesh", "Hyderabad, Telangana", "Bangalore, Karnataka",
        "Chennai, Tamil Nadu", "Mumbai, Maharashtra", "Pune, Maharashtra",
        "Delhi, NCR", "Kolkata, West Bengal", "Ahmedabad, Gujarat", "Jaipur, Rajasthan"
    ];
    const educations = [
        "B.Tech in Computer Science (IIT Bombay)",
        "M.Tech in Software Engineering (BITS Pilani)",
        "B.Sc in Information Technology (VIT)",
        "MBA in Human Resources (IIM Ahmedabad)",
        "Bachelor of Computer Applications (BCA)",
        "M.S. in Data Science (IISc Bangalore)"
    ];
    const skillsList = [
        "React, Node.js, Tailwind CSS, JavaScript",
        "Java, Spring Boot, MySQL, Hibernate",
        "Python, Django, PostgreSQL, Machine Learning",
        "AWS, Docker, Kubernetes, CI/CD",
        "Angular, .NET Core, SQL Server, C#",
        "Product Management, Agile, Jira, Scrum"
    ];
    const positions = [
        "Software Engineer", "Frontend Developer", "Backend Developer",
        "Full Stack Developer", "Technical Lead", "Project Manager", "DevOps Engineer"
    ];

    const currentCompanies = [
        "Infosys", "Wipro", "TCS", "HCLTech", "Cognizant", "Zoho", "Freshworks"
    ];

    const aboutMeList = [
        "Passionate full-stack developer with 3+ years of experience building scalable web applications. I love solving complex problems and learning new technologies.",
        "Data science enthusiast with a strong background in Python and machine learning. Experienced in extracting insights from large datasets to drive business decisions.",
        "Frontend specialist focused on creating intuitive and accessible user interfaces. Expert in React and modern CSS frameworks.",
        "Backend engineer with expertise in Java and Spring Boot. Committed to building robust and performant server-side applications.",
        "DevOps professional dedicated to automating infrastructure and improving deployment pipelines using Docker, Kubernetes, and AWS.",
        "Product-minded developer who enjoys bridging the gap between technical implementation and business requirements.",
        "Enthusiastic software engineer with a focus on clean code and agile methodologies. Always eager to collaborate and contribute to innovative projects."
    ];

    const experienceList = [
        "Software Engineer at Infosys (2 years) - Developed and maintained several internal tools using React and Node.js. Improved system performance by 20%.\nFull Stack Developer Intern at TCS (6 months) - Assisted in the development of a client-facing web application.",
        "Senior Backend Developer at Wipro (4 years) - Led a team of 5 developers in architecting a high-traffic e-commerce platform. Implemented microservices using Spring Boot.\nJava Developer at Cognizant (2 years) - Contributed to the development of enterprise-level financial software.",
        "Data Analyst at Analytics Vidhya (1.5 years) - Performed data cleaning, visualization, and statistical analysis for various consulting projects.\nMachine Learning Intern at Adobe (6 months) - Researched and implemented computer vision algorithms.",
        "Frontend Engineer at Zoho (3 years) - Built and optimized user dashboards using Vue.js and Tailwind CSS. Collaborated closely with UI/UX designers.\nWeb Developer at a local startup (1 year) - Created responsive websites for small businesses.",
        "DevOps Engineer at HCLTech (2.5 years) - Managed CI/CD pipelines and orchestrated containerized applications using Jenkins and Kubernetes.\nSystems Administrator at an ISP (2 years) - Maintained network infrastructure and servers.",
        "Technical Lead at Freshworks (5 years) - Oversaw the development of a SaaS-based CRM system. Mentored junior developers and ensured code quality.\nSoftware Developer at Mindtree (3 years) - Worked on legacy system migration projects.",
        "Project Manager at Tech Mahindra (6 years) - Successfully delivered multiple IT projects on time and within budget. Facilitated agile ceremonies and stakeholder communication."
    ];

    for (let i = 0; i < userNames.length; i++) {
        const name = userNames[i];
        const cleanName = name.toLowerCase().replace(/\s+/g, "");
        const email = `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`;
        const passwordRaw = cleanName.substring(0, 5) + "123";
        const hashedPassword = await bcrypt.hash(passwordRaw, 10);

        await prisma.user.create({
            data: {
                id: i < hardcodedUserIds.length ? hardcodedUserIds[i] : undefined,
                userName: name,
                email: email,
                password: hashedPassword,
                phone: `+91 9${87650000 + i}`,
                location: locations[i % locations.length],
                education: educations[i % educations.length],
                programmingLanguages: skillsList[i % skillsList.length],
                position: positions[i % positions.length],
                currentCompany: currentCompanies[i % currentCompanies.length],
                about: aboutMeList[i % aboutMeList.length],
                experience: experienceList[i % experienceList.length],
                role: 'user',
            }
        });
    }
    const allUsers = await prisma.user.findMany();

    console.log('Seeding 30 realistic IT/Tech companies with unique stories...');
    const companiesData = [
        {
            name: "Google",
            industry: "Technology",
            about: "Google's mission is to organize the world's information and make it universally accessible and useful. From search to cloud computing, we build products that help billions of people.",
            website: "https://www.google.com",
            location: "Mountain View, California",
            country: "USA",
            size: "100,000+",
            founded: "1998"
        },
        {
            name: "Microsoft",
            industry: "Technology",
            about: "Microsoft enables digital transformation for the era of an intelligent cloud and an intelligent edge. Its mission is to empower every person and every organization on the planet to achieve more.",
            website: "https://www.microsoft.com",
            location: "Redmond, Washington",
            country: "USA",
            size: "100,000+",
            founded: "1975"
        },
        {
            name: "GitHub",
            industry: "Software",
            about: "GitHub is the developer company. We make it easier for developers to be developers: to work together, to solve challenging problems, and to create the world’s most important technologies.",
            website: "https://github.com",
            location: "San Francisco, California",
            country: "USA",
            size: "2,500+",
            founded: "2008"
        },
        {
            name: "Airbnb",
            industry: "Travel",
            about: "Airbnb is a mission-driven company focused on helping create a world where anyone can belong anywhere. It offers a global platform for unique stays and experiences.",
            website: "https://www.airbnb.com",
            location: "San Francisco, California",
            country: "USA",
            size: "6,000+",
            founded: "2008"
        },
        {
            name: "GitLab",
            industry: "Software",
            about: "GitLab is the most comprehensive AI-powered DevSecOps platform, enabling organizations to deliver software faster and more efficiently while strengthening security.",
            website: "https://about.gitlab.com",
            location: "San Francisco, California",
            country: "USA",
            size: "2,000+",
            founded: "2011"
        },
        {
            name: "InVision",
            industry: "Design",
            about: "InVision is the leading product design and development platform for teams to build world-class digital experiences.",
            website: "https://www.invisionapp.com",
            location: "New York, USA",
            country: "USA",
            size: "800+",
            founded: "2011"
        },
        {
            name: "Tata Consultancy Services (TCS)",
            industry: "IT Services",
            about: "A global leader in IT services, consulting & business solutions with a large network of innovation & delivery centers across India and the globe."
        },
        {
            name: "CodeCrafters Solutions",
            industry: "Software Development",
            about: "A boutique development house focusing on high-end React and Node.js applications. We pride ourselves on clean architecture and test-driven development."
        },
        {
            name: "ByteLogic Systems",
            industry: "Cybersecurity",
            about: "Providing military-grade encryption and security auditing for the modern web. We secure the digital future of banking and healthcare."
        },
        {
            name: "Nexus AI Labs",
            industry: "Artificial Intelligence",
            about: "Pioneering the next wave of generative AI and neural networks. Our labs are at the forefront of machine learning and natural language processing."
        },
        {
            name: "TechFlow Software",
            industry: "SaaS",
            about: "We build workflow automation tools that help teams stay productive. Our platform integrates with everything, making work feel like play."
        },
        {
            name: "CloudMatrix IT",
            industry: "Cloud Computing",
            about: "Helping businesses migrate to the cloud with zero downtime. We specialize in multi-cloud strategies and infrastructure as code."
        },
        {
            name: "DataForge Analytics",
            industry: "Data Science",
            about: "Turning raw data into actionable insights. Our proprietary algorithms help retail giants predict consumer behavior with 99% accuracy."
        },
        {
            name: "SyncWave Tech",
            industry: "Communication",
            about: "Redefining real-time communication for remote teams. Our low-latency protocols power the next generation of video conferencing."
        },
        {
            name: "NovaCode Systems",
            industry: "FinTech",
            about: "Building the backbone of modern digital banking. Our APIs handle millions of transactions per second with absolute precision."
        },
        {
            name: "Apex Dev Labs",
            industry: "Software Engineering",
            about: "Where experimental code meets production. We are a collective of developers pushing the boundaries of what's possible in the browser."
        },
        {
            name: "Zenith Cloud Services",
            industry: "Cloud Computing",
            about: "Enterprise-grade hosting and serverless architecture. We maintain 99.999% uptime for the world's most demanding applications."
        },
        {
            name: "Quantum Script",
            industry: "Advanced Computing",
            about: "Exploring the intersection of quantum computing and web development. We help firms prepare for the post-quantum encryption era."
        },
        {
            name: "MindThread IT",
            industry: "Consulting",
            about: "Technical consulting for Fortune 500 companies. We don't just write code; we solve business problems with elegant technical solutions."
        },
        {
            name: "BitStream Solutions",
            industry: "Streaming Technologies",
            about: "Powering the future of high-definition video delivery. Our CDN technology ensures buff-free experiences for millions globally."
        },
        {
            name: "EdgeByte Systems",
            industry: "Embedded Systems",
            about: "Specializing in IoT and edge computing. We bring intelligence to everyday devices, from smart homes to industrial machinery."
        },
        {
            name: "Infinity Coding Hub",
            industry: "Education Technology",
            about: "Teaching the next generation of world-class developers. Our platform uses interactive coding challenges to make learning fun."
        },
        {
            name: "Codiq IT Solutions",
            industry: "E-commerce",
            about: "Building the digital storefronts of the future. We provide end-to-end e-commerce solutions that scale with your business."
        },
        {
            name: "SwiftCore Tech",
            industry: "Mobile Development",
            about: "Crafting beautiful and performant mobile experiences for iOS and Android. We are the architects behind multiple award-winning apps."
        },
        {
            name: "PixelPerfect Software",
            industry: "UI/UX Design",
            about: "Where design meets engineering. We specialize in front-end development that looks as good as it functions."
        },
        {
            name: "DevSync Systems",
            industry: "DevOps",
            about: "Automating the path from local dev to production. Our tools minimize friction and maximize deployment frequency."
        },
        {
            name: "Aura Digital",
            industry: "Marketing Tech",
            about: "Integrating data with creative marketing. We build tools that help brands reach their audience in meaningful, data-driven ways."
        },
        {
            name: "Velocity Coding",
            industry: "Software Development",
            about: "Built for speed. We help startups launch MVPs in weeks, not months, without sacrificing code quality or scalability."
        },
        {
            name: "Orbit IT Labs",
            industry: "Space Technology",
            about: "Handling ground station software and satellite telemetry. We bridge the gap between earth and the stars with robust code."
        },
        {
            name: "Visionary Softwares",
            industry: "Virtual Reality",
            about: "Creating immersive VR and AR experiences for training and entertainment. Our software brings the virtual world to life."
        },
        {
            name: "BlueChip Analytics",
            industry: "Big Data",
            about: "Specializing in large-scale data lakes and real-time processing using Spark and Hadoop. We find the signal in the noise."
        },
        {
            name: "EliteCode Systems",
            industry: "Custom Software",
            about: "Exclusive software development for high-stakes projects. When failure is not an option, the world's leaders call EliteCode."
        },
        {
            name: "InnoVate Tech",
            industry: "Renewable Energy Tech",
            about: "Software solutions for the green energy revolution. We optimize grid performance and solar farm output using AI."
        },
        {
            name: "Global Logic Systems",
            industry: "Outsourcing",
            about: "Connecting global talent with enterprise needs. We provide scale and expertise for the world's largest digital transformations."
        }
    ];

    const uniqueCultures = [
        "Innovation-first mindset with weekly R&D hours and global engineering collaboration.",
        "Empowering developers with top-tier hardware, unlimited cloud credits, and remote-first flexibility.",
        "Large-scale enterprise reach with structured growth paths and extensive health benefits.",
        "Agile startup feel specializing in clean code, automated testing, and rapid deployment.",
        "Focus on backend excellence, distributed systems, and low-latency architecture.",
        "AI-driven culture where research meets production, offering heavy learning stipends.",
        "Dynamic software house prioritizing creative UI/UX and modern frontend stacks.",
        "Cloud-native workspace emphasizing Kubernetes, Docker, and seamless CI/CD pipelines.",
        "Security-centric environment dedicated to ethical hacking and robust network protocols.",
        "Data-driven culture leveraging big data and machine learning for market insights.",
        "Sync-focused team environment with standups, pair programming, and flat hierarchy.",
        "Logic-oriented development house specializing in complex financial algorithms.",
        "Modern system architecture focus with a strong emphasis on microservices.",
        "Experimental lab environment for testing new technologies and framework prototypes.",
        "Enterprise cloud solutions with a heavy focus on uptime, reliability, and scale.",
        "Scripting and automation enthusiasts automating every manual task in sight.",
        "Human-centric tech company focusing on software accessibility and UI inclusivity.",
        "High-throughput data streaming specialists working with Kafka and real-time processing.",
        "Edge computing pioneers bringing compute power closer to the end-user.",
        "Community-focused hub with open-source contributions and monthly hackathons.",
        "Bespoke IT solutions provider serving global clients with tailored tech stacks.",
        "High-speed core technology development with a focus on performance optimization.",
        "Creative studio where design meets high-performance web and mobile engines.",
        "Collaborative sync environment for full-stack engineers and product owners.",
        "Digital-first workspace focusing on the next generation of mobile experiences.",
        "Velocity-driven team prioritizing fast iterations and market-ready MVPs.",
        "Space-tech and orbit-based data processing enthusiasts looking beyond earth.",
        "Visionary software house building for the future of the decentralized web.",
        "Analytical thinkers solving real-world problems through complex data visualization.",
        "Elite coding circle providing top-tier consulting for mission-critical systems."
    ];

    const sizes = ["50-200", "201-500", "501-2000", "2000-5000", "5000+"];
    const createdCompanies = [];

    for (let i = 0; i < companiesData.length; i++) {
        const companyInfo = companiesData[i];
        const domain = companyInfo.name.toLowerCase().replace(/[\s&().]+/g, "");
        const email = `hr@${domain}.com`;
        const passwordRaw = domain.substring(0, 5) + "123";
        const hashedPassword = await bcrypt.hash(passwordRaw, 10);

        const isGlobal = i < 2;
        const country = isGlobal ? "USA" : "India";
        const location = isGlobal ? "Mountain View / Redmond" : locations[i % locations.length];

        const company = await prisma.company.create({
            data: {
                companyName: companyInfo.name,
                email: email,
                password: hashedPassword,
                website: companyInfo.website || `https://www.${domain}.com`,
                location: companyInfo.location || location,
                country: companyInfo.country || country,
                industry: companyInfo.industry,
                size: companyInfo.size || sizes[i % sizes.length],
                founded: companyInfo.founded || `${1990 + (i % 30)}`,
                about: companyInfo.about,
                culture: uniqueCultures[i] || "Innovative tech environment with a focus on professional growth.",
                role: 'company',
            }
        });
        createdCompanies.push(company);

        const jobTitlesBatch = [
            ["Senior React Developer", "Frontend Engineer"],
            ["Backend Node.js Developer", "Systems Architect"],
            ["Full Stack Engineer", "DevOps Specialist"],
            ["AI/ML Researcher", "Data Scientist"],
            ["Cybersecurity Analyst", "Security Engineer"]
        ];

        const selectedBatch = jobTitlesBatch[i % jobTitlesBatch.length];
        for (const title of selectedBatch) {
            await prisma.job.create({
                data: {
                    title,
                    companyName: companyInfo.name,
                    location: location,
                    type: i % 3 === 0 ? "remote" : "full-time",
                    salary: `${40 + (i % 60)}k - ${100 + (i % 80)}k`,
                    experience: `${i % 5}+ years`,
                    skills: skillsList[i % skillsList.length],
                    description: `Exciting opportunity for a ${title} to join our team at ${companyInfo.name}. ${companyInfo.about}`,
                    isRemote: i % 3 === 0,
                    companyId: company.id
                }
            });
        }
    }

    console.log('Seeding Community Posts...');
    const postTopics = [
        { title: "Tips for Crack Coding Interviews", content: "Practice LeetCode consistently, focus on DSA fundamentals, and don't forget system design!", category: "Tech Talk" },
        { title: "Modern Tech Stacks in 2024", content: "Next.js, Tailwind, and Supabase seem to be the winning combo for startups right now.", category: "Tech Talk" },
        { title: "Remote vs Office: What's your pick?", content: "Remote offers freedom but office has better collaboration. What do you guys think?", category: "General" },
        { title: "How to negotiate your salary?", content: "Always research market rates, highlight your impact, and don't be afraid to walk away.", category: "Career Advice" },
        { title: "The rise of AI in Software Dev", content: "Will AI replace us or make us super-engineers? Let's discuss.", category: "Tech Talk" },
        { title: "Our company is hiring React Devs!", content: "Google is looking for talented React developers for our Mountain View office. Check out our careers page!", category: "Job Referrals" },
        { title: "Announcing our new AI Product", content: "Microsoft is proud to announce Copilot+, the new standard for AI-integrated computing.", category: "Company News" },
        { title: "Best resources to learn System Design", content: "ByteByteGo and the Designing Data-Intensive Applications book are gold standards.", category: "Career Advice" },
        { title: "State of DevOps in India", content: "Kubernetes adoption is peaking. Automation is no longer optional.", category: "Tech Talk" },
        { title: "Why networking matters in Tech", content: "Most jobs are filled through referrals. Build your network on LinkedIn and Twitter.", category: "Career Advice" }
    ];

    const createdPosts = [];
    for (let i = 0; i < postTopics.length; i++) {
        const topic = postTopics[i];
        const isUserPost = i < 5 || i >= 8;
        const authorId = isUserPost ? allUsers[i % allUsers.length].id : createdCompanies[i % createdCompanies.length].id;

        const post = await prisma.communityPost.create({
            data: {
                title: topic.title,
                content: topic.content,
                category: topic.category,
                userId: isUserPost ? authorId : undefined,
                companyId: isUserPost ? undefined : authorId
            }
        });
        createdPosts.push(post);
    }

    console.log('Seeding Community Comments...');
    const commentTexts = [
        "Spot on! Consisency is key.",
        "Totally agree with the salary negotiation part.",
        "I prefer hybrid, best of both worlds.",
        "Do you have a link for the React job?",
        "Amazing news! Can't wait to try it.",
        "Copilot is already changing my workflow.",
        "System design is so underrated.",
        "Great post, thanks for sharing!",
        "I think AI will definitely make us more productive.",
        "Location for the React job please?"
    ];

    for (let i = 0; i < createdPosts.length * 2; i++) {
        const post = createdPosts[i % createdPosts.length];
        const isUserComment = i % 2 === 0;
        const authorId = isUserComment ? allUsers[i % allUsers.length].id : createdCompanies[i % createdCompanies.length].id;

        await prisma.communityComment.create({
            data: {
                content: commentTexts[i % commentTexts.length],
                postId: post.id,
                userId: isUserComment ? authorId : undefined,
                companyId: isUserComment ? undefined : authorId
            }
        });
    }

    console.log('Seeding Community Votes...');
    for (let i = 0; i < createdPosts.length * 5; i++) {
        const post = createdPosts[i % createdPosts.length];
        const isUserVote = i % 2 === 0;
        const authorId = isUserVote ? allUsers[i % allUsers.length].id : createdCompanies[i % createdCompanies.length].id;

        await prisma.communityVote.create({
            data: {
                type: i % 4 === 0 ? "dislike" : "like",
                postId: post.id,
                userId: isUserVote ? authorId : undefined,
                companyId: isUserVote ? undefined : authorId
            }
        });
    }

    console.log('Seeding Job Applications (with Skill-Matching)...');
    const allJobs = await prisma.job.findMany();
    const applicationStatuses = ["Pending", "Reviewing", "Interview", "Hired", "Rejected"];

    for (let i = 0; i < allUsers.length; i++) {
        const user = allUsers[i];
        const userSkills = (user.programmingLanguages || "").toLowerCase();
        const userPos = (user.position || "").toLowerCase();

        // Skill-matching logic
        const relevantJobs = allJobs.filter(job => {
            const title = job.title.toLowerCase();
            if (userSkills.includes("react") && (title.includes("react") || title.includes("frontend"))) return true;
            if (userSkills.includes("node") && (title.includes("node") || title.includes("backend"))) return true;
            if (userSkills.includes("python") && (title.includes("python") || title.includes("data"))) return true;
            if (userSkills.includes("java") && (title.includes("java") || title.includes("backend"))) return true;
            if (userPos.includes("devops") && (title.includes("devops") || title.includes("architect"))) return true;
            if (userPos.includes("manager") && (title.includes("lead") || title.includes("manager") || title.includes("architect"))) return true;
            return false;
        });

        let numApplications = 0;
        if (i >= 3 && i <= 8) {
            numApplications = 1;
        } else if (i >= 9) {
            numApplications = Math.floor(Math.random() * 2) + 2; // 2 or 3
        }

        const selectedJobs = [];
        const pool = relevantJobs.length > 0 ? relevantJobs : allJobs; // Fallback to all jobs if no matches

        for (let j = 0; j < numApplications; j++) {
            let randomJob;
            let attempts = 0;
            do {
                randomJob = pool[Math.floor(Math.random() * pool.length)];
                attempts++;
            } while (selectedJobs.some(job => job.id === randomJob.id) && attempts < 10);

            if (selectedJobs.some(job => job.id === randomJob.id)) continue;
            selectedJobs.push(randomJob);

            await prisma.application.create({
                data: {
                    jobId: randomJob.id,
                    userId: user.id,
                    status: applicationStatuses[Math.floor(Math.random() * applicationStatuses.length)],
                    experience: user.experience,
                    education: user.education,
                    languages: user.programmingLanguages,
                    resumeUrl: user.resumeUrl || "https://example.com/resume.pdf",
                    resumeName: user.resumeName || "resume.pdf",
                    notes: `Highly interested in the ${randomJob.title} position at ${randomJob.companyName}. I believe my skills in ${user.programmingLanguages} make me a great fit.`,
                    phone: user.phone
                }
            });
        }
    }

    console.log('Seeding completed successfully!');
}

main()
    .catch((e) => {
        console.error('Error during seeding:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
