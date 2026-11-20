import type { BaselineContentBlock } from "../content-blocks";

export const ADMISSIONS_PLACEMENTS_RESEARCH_BASELINE_BLOCKS: Record<string, BaselineContentBlock> = {
    // -------------------------------------------------------------
    // PHASE 5: ADMISSIONS (13 Routes)
    // -------------------------------------------------------------
    page_admissions: {
        id: "baseline-page-admissions",
        key: "page_admissions",
        title: "Admissions Overview",
        block_type: "json",
        content: "Overview of B.Tech and Diploma admissions at JCMC SIIT.",
        structured_data: {
            hero: {
                badge: "Admissions 2026–2027",
                title: "Your Engineering Future Starts Here",
                subtitle: "Join John Cox Memorial CSI Institute of Technology, Thiruvananthapuram. Explore our government quota and merit management seats.",
                bannerImage: "/campus/cl_student_life_1779730901783.png"
            },
            contact: {
                phone: "+91 9496 981 777",
                email: "admissions@jcmcsiit.ac.in",
                hours: "9:00 AM – 5:00 PM (Monday to Saturday)"
            },
            steps: [
                { step: "01", title: "Registration", desc: "Fill out the online application form with personal and academic details." },
                { step: "02", title: "Document Upload", desc: "Submit your 10th/12th marklists, KEAM admit card, and category certificates." },
                { step: "03", title: "Merit Verification & Counseling", desc: "Counseling sessions for Government and Management merit quota allocations." },
                { step: "04", title: "Seat Confirmation", desc: "Pay initial admission fees and secure your seat in your preferred branch." }
            ],
            eligibility_highlights: [
                "Candidates must have passed 10+2 with 45% aggregate in PCM.",
                "KEAM qualified score required for engineering merit quota.",
                "Direct second-year admission available for Diploma lateral entrants."
            ]
        },
        status: "published"
    },

    page_admissions_apply: {
        id: "baseline-page-admissions-apply",
        key: "page_admissions_apply",
        title: "Apply Online",
        block_type: "json",
        content: "Online application portal instructions and deadlines.",
        structured_data: {
            hero: {
                badge: "Direct Admission Portal",
                title: "Apply for B.Tech & Diploma Admissions",
                subtitle: "Simple, transparent online application process for the 2026–2027 academic session."
            },
            application_fee: "₹500 (Non-refundable)",
            helpline: "+91 9496 981 777",
            deadlines: [
                { phase: "Phase 1 Applications", date: "June 15, 2026" },
                { phase: "KEAM Quota Allotment", date: "July 10, 2026" },
                { phase: "Management Merit Admissions", date: "July 25, 2026" }
            ],
            portal_url: "/admissions/application-form"
        },
        status: "published"
    },

    page_admissions_application: {
        id: "baseline-page-admissions-application",
        key: "page_admissions_application",
        title: "Admission Application Form",
        block_type: "json",
        content: "Application form details and instructions.",
        structured_data: {
            hero: {
                badge: "Online Registration",
                title: "Admission Application Form",
                subtitle: "Please verify all academic transcripts before submitting your application."
            },
            instructions: [
                "Keep scanned copies of 10th and 12th marklists ready in PDF format.",
                "Provide an active student email and parent mobile number for verification SMS.",
                "All allotments are subject to verification of original certificates."
            ]
        },
        status: "published"
    },

    page_admissions_application_form: {
        id: "baseline-page-admissions-application-form",
        key: "page_admissions_application_form",
        title: "Admission Application Form (Interactive)",
        block_type: "json",
        content: "Interactive admission application workflow.",
        structured_data: {
            title: "Online Admission Application",
            notice: "Secure registration gateway connected to college admissions registry."
        },
        status: "published"
    },

    page_admissions_e_brochure: {
        id: "baseline-page-admissions-e-brochure",
        key: "page_admissions_e_brochure",
        title: "Institutional E-Brochure",
        block_type: "json",
        content: "Downloadable institutional prospectus and e-brochure.",
        structured_data: {
            hero: {
                badge: "Prospectus 2026",
                title: "Download College E-Brochure",
                subtitle: "Comprehensive guide to our departments, campus life, placement milestones, and student scholarships."
            },
            file_name: "E_Brochure_2026.pdf",
            file_size: "8.4 MB",
            download_url: "/admission/E_Brochure_2026.pdf"
        },
        status: "published"
    },

    page_admissions_fees_scholarships: {
        id: "baseline-page-admissions-fees-scholarships",
        key: "page_admissions_fees_scholarships",
        title: "Fees & Scholarships",
        block_type: "json",
        content: "Official fee structures and merit scholarship schemes.",
        structured_data: {
            hero: {
                badge: "Transparent Fee Structure",
                title: "Fees & Institutional Scholarships",
                subtitle: "Government-approved tuition fees, lateral entry concessions, and merit scholarships for deserving students."
            },
            admission_fees: [
                { item: "Application & Administration Fee", amount: "2,000", desc: "One-time payment at the time of admission" },
                { item: "PTA Subscription", amount: "1,200", desc: "Payable annually" },
                { item: "Smart Classroom Fee", amount: "250", desc: "Payable every semester" },
                { item: "Placement & Training Classes", amount: "2,000", desc: "Payable annually" },
                { item: "College Development Fund", amount: "3,000", desc: "One-time payment" },
                { item: "Caution Deposit", amount: "10,000", desc: "Refundable deposit upon course completion" }
            ],
            tuition_fees: [
                { branch: "AI & Machine Learning", govt: "₹42,000/-", mgmt: "₹48,000/-", nri: "₹60,000/-" },
                { branch: "Computer Science & Engineering", govt: "₹40,000/-", mgmt: "₹45,000/-", nri: "₹55,000/-" },
                { branch: "Electronics & Communication", govt: "₹37,500/-", mgmt: "₹40,000/-", nri: "₹55,000/-" },
                { branch: "Electrical & Electronics / Civil / Mechanical", govt: "₹33,000/-", mgmt: "₹35,000/-", nri: "₹43,000/-" }
            ],
            scholarships: [
                { scheme: "Bishop Rt. Rev. Dr. Prinstone Ben Merit Scholarship", benefit: "Up to 100% tuition waiver for top KEAM rankers (< 5000 rank)." },
                { scheme: "CSI Church Merit Concession", benefit: "Special concessions for eligible students from Church of South India diocese parishes." },
                { scheme: "Girl Child Engineering Scholarship", benefit: "Financial fee concessions to encourage female participation in core engineering." }
            ]
        },
        status: "published"
    },

    page_admissions_financial_aid: {
        id: "baseline-page-admissions-financial-aid",
        key: "page_admissions_financial_aid",
        title: "Financial Aid & Educational Loans",
        block_type: "json",
        content: "Financial aid opportunities and banking loan facilitation.",
        structured_data: {
            hero: {
                badge: "Student Support",
                title: "Financial Aid & Educational Loans",
                subtitle: "Assisting students from diverse socioeconomic backgrounds to secure bank education loans and government scholarships."
            },
            bank_partners: [
                { name: "State Bank of India (SBI)", desc: "Direct education loan facilitation under the Vidya Lakshmi scheme." },
                { name: "Canara Bank", desc: "Expedited educational loan processing for admitted students." },
                { name: "South Indian Bank", desc: "Campus loan camp during initial admission counseling." }
            ]
        },
        status: "published"
    },

    page_admissions_keam_prospectus: {
        id: "baseline-page-admissions-keam-prospectus",
        key: "page_admissions_keam_prospectus",
        title: "KEAM Prospectus & Guidelines",
        block_type: "json",
        content: "Official KEAM CEE prospectus and allotment codes.",
        structured_data: {
            hero: {
                badge: "CEE Code: JIT",
                title: "KEAM Allotment & Prospectus",
                subtitle: "Official Kerala Engineering Architecture Medical (KEAM) counseling guidelines and college option registration code."
            },
            college_code: "JIT",
            cee_portal_url: "https://cee.kerala.gov.in",
            prospectus_pdf_url: "/admission/Prospectus%20keam%202026.pdf"
        },
        status: "published"
    },

    page_admissions_payment: {
        id: "baseline-page-admissions-payment",
        key: "page_admissions_payment",
        title: "Online Fee Payment",
        block_type: "json",
        content: "Official fee payment gateway and bank account details.",
        structured_data: {
            hero: {
                badge: "Secure Payment Gateway",
                title: "Online Fee Payment Portal",
                subtitle: "Secure online payment options for semester fees, hostel fees, and admission deposits via UPI, Net Banking, and Cards."
            },
            bank_details: {
                accountName: "John Cox Memorial CSI Institute of Technology",
                bankName: "South Indian Bank",
                branch: "Kannammoola Branch, Thiruvananthapuram",
                accountNumber: "025405300000XXXX",
                ifscCode: "SIBL0000254"
            },
            portal_url: "/onlinepayment"
        },
        status: "published"
    },

    page_admissions_pg: {
        id: "baseline-page-admissions-pg",
        key: "page_admissions_pg",
        title: "PG Admissions",
        block_type: "json",
        content: "Postgraduate admissions information and criteria.",
        structured_data: {
            hero: {
                badge: "Postgraduate Admissions",
                title: "M.Tech & PG Degree Admissions",
                subtitle: "Eligibility criteria, seat matrices, and application steps for postgraduate programs."
            },
            eligibility: "Candidates with a valid B.Tech / B.E. degree and qualifying marks as stipulated by KTU and DTE Kerala."
        },
        status: "published"
    },

    page_admissions_preparation_tests: {
        id: "baseline-page-admissions-preparation-tests",
        key: "page_admissions_preparation_tests",
        title: "Preparation Tests & Model Papers",
        block_type: "json",
        content: "Entrance preparation materials and practice tests.",
        structured_data: {
            hero: {
                badge: "Entrance Mentoring",
                title: "Preparation Tests & KEAM Mock Papers",
                subtitle: "Free sample questions and mock tests prepared by our senior mathematics and physics faculty."
            },
            resources: [
                { title: "Mathematics Mock Paper I", questions: "60 Questions", downloadUrl: "/general/s1s2/c_programming" },
                { title: "Physics & Chemistry Mock Paper II", questions: "60 Questions", downloadUrl: "/general/s1s2/c_programming" }
            ]
        },
        status: "published"
    },

    page_admissions_ug: {
        id: "baseline-page-admissions-ug",
        key: "page_admissions_ug",
        title: "UG Admissions (B.Tech)",
        block_type: "json",
        content: "Undergraduate B.Tech admissions overview.",
        structured_data: {
            hero: {
                badge: "Undergraduate Seats",
                title: "B.Tech Admissions 2026",
                subtitle: "Government Merit Quota and Management Direct Admissions across our 7 engineering streams."
            },
            total_seats: "270 Seats",
            counseling_code: "JIT"
        },
        status: "published"
    },

    // -------------------------------------------------------------
    // PHASE 6: PLACEMENTS (3 Routes)
    // -------------------------------------------------------------
    page_placements: {
        id: "baseline-page-placements",
        key: "page_placements",
        title: "Placements Overview",
        block_type: "json",
        content: "Placement highlights, recruiters, and career guidance unit.",
        structured_data: {
            hero: {
                badge: "Career Excellence",
                title: "Career Guidance & Placement Unit (CGPU)",
                subtitle: "Bridging the gap between academic rigor and global corporate expectations through year-round aptitude training, technical bootcamps, and campus drives.",
                bannerImage: "/campus/featured_banner.png"
            },
            stats: [
                { label: "Placement Rate", value: "85%+" },
                { label: "Highest Package", value: "₹12.0 LPA" },
                { label: "Recruiting Partners", value: "50+" },
                { label: "Total Offers (2025)", value: "180+" }
            ],
            officer: {
                name: "Prof. Placement Officer",
                designation: "Training & Placement Officer (TPO)",
                phone: "0471 2550474",
                email: "cgpu@jcmcsiit.ac.in",
                quote: "At JCMC SIIT, we do not simply train students to pass interviews; we shape ethical, adaptable engineering professionals who make lasting impacts in leading technology organizations."
            },
            initiatives: [
                { title: "Technical Bootcamps", desc: "Full-stack development, Python, cloud architectures, and embedded IoT training." },
                { title: "Soft Skills & Mock Interviews", desc: "Rigorous group discussions, corporate etiquette, and individual resume workshops." },
                { title: "Internship Programs", desc: "Mandatory KTU industrial internships with leading IT parks and core manufacturing units." }
            ]
        },
        status: "published"
    },

    page_placements_recruiters: {
        id: "baseline-page-placements-recruiters",
        key: "page_placements_recruiters",
        title: "Recruiting Partners",
        block_type: "json",
        content: "Our corporate network and recruiting partners.",
        structured_data: {
            hero: {
                badge: "Corporate Partnerships",
                title: "Our Recruiting Partners",
                subtitle: "Prestigious multinational companies, IT giants, and core engineering corporations who regularly hire JCMC SIIT graduates."
            },
            recruiters: [
                { name: "Tata Consultancy Services (TCS)", tier: "Tier 1", category: "IT / Services" },
                { name: "Infosys", tier: "Tier 1", category: "IT / Consulting" },
                { name: "Cognizant", tier: "Tier 1", category: "Digital Engineering" },
                { name: "Wipro", tier: "Tier 1", category: "IT & Automation" },
                { name: "IBS Software", tier: "Core IT", category: "Aviation & Logistics" },
                { name: "UST Global", tier: "Digital", category: "Enterprise Solutions" },
                { name: "Quest Global", tier: "Core Engineering", category: "Mechanical & Aerospace" },
                { name: "NeST Digital", tier: "Embedded Systems", category: "Electronics & IoT" }
            ]
        },
        status: "published"
    },

    page_placements_statistics: {
        id: "baseline-page-placements-statistics",
        key: "page_placements_statistics",
        title: "Placement Statistics & Records",
        block_type: "json",
        content: "Year-wise placement performance and package statistics.",
        structured_data: {
            hero: {
                badge: "Performance Audit",
                title: "Placement Statistics & Track Record",
                subtitle: "Transparent year-on-year data reflecting our growing student recruitment figures across IT and core sectors."
            },
            years: [
                { year: "2024–2025", totalOffers: 184, highestPackage: "12.0 LPA", avgPackage: "4.8 LPA", placementPercent: "86%" },
                { year: "2023–2024", totalOffers: 165, highestPackage: "10.5 LPA", avgPackage: "4.5 LPA", placementPercent: "83%" },
                { year: "2022–2023", totalOffers: 152, highestPackage: "9.0 LPA", avgPackage: "4.2 LPA", placementPercent: "80%" }
            ]
        },
        status: "published"
    },

    // -------------------------------------------------------------
    // PHASE 7: RESEARCH (5 Routes)
    // -------------------------------------------------------------
    page_research: {
        id: "baseline-page-research",
        key: "page_research",
        title: "Research & Innovation",
        block_type: "json",
        content: "Research overview, thrust areas, and faculty publications.",
        structured_data: {
            hero: {
                badge: "Innovation Ecosystem",
                title: "Research & Development Cell",
                subtitle: "Fostering interdisciplinary research, patent filings, funded projects, and scholarly publications across engineering domains.",
                bannerImage: "/campus/featured_research.png"
            },
            thrust_areas: [
                { title: "Artificial Intelligence for Healthcare", desc: "Automated diagnostic tools, biomedical image analysis, and assistive robotics." },
                { title: "Renewable Energy & Smart Microgrids", desc: "Solar photovoltaic integration, EV charging systems, and battery management." },
                { title: "Sustainable Concrete & Geo-Structures", desc: "Eco-friendly composite materials, industrial waste recycling, and earthquake resilience." },
                { title: "Advanced Manufacturing & Robotics", desc: "CNC automation, 3D additive manufacturing, and autonomous drones." }
            ]
        },
        status: "published"
    },

    page_research_centers: {
        id: "baseline-page-research-centers",
        key: "page_research_centers",
        title: "Research Centres & Thrust Areas",
        block_type: "json",
        content: "Dedicated departmental research centres.",
        structured_data: {
            hero: {
                badge: "Specialized Labs",
                title: "Institutional Research Centres",
                subtitle: "Advanced research centres facilitating faculty research, university projects, and industry consultancy."
            },
            centers: [
                { name: "Center for Cognitive Artificial Intelligence", dept: "CSE & AIML", focus: "Deep learning models, natural language understanding, and edge AI." },
                { name: "Center for Clean Power & E-Mobility", dept: "EEE & ECE", focus: "Electric vehicle powertrain design, power electronics converters, and grid storage." },
                { name: "Advanced Materials & Structural Testing Center", dept: "Civil & Mechanical", focus: "Non-destructive testing, concrete durability, and composite material characterization." }
            ]
        },
        status: "published"
    },

    page_research_iic: {
        id: "baseline-page-research-iic",
        key: "page_research_iic",
        title: "Institution's Innovation Council (IIC)",
        block_type: "json",
        content: "Ministry of Education (MoE) Innovation Cell chapter details.",
        structured_data: {
            hero: {
                badge: "MoE Innovation Cell",
                title: "Institution's Innovation Council (IIC)",
                subtitle: "Promoting innovation, start-up culture, and intellectual property awareness under the Ministry of Education guidelines."
            },
            activities: [
                { title: "Ideation Workshops", desc: "Semester-wise design thinking and hackathon bootcamps." },
                { title: "Intellectual Property Rights (IPR)", desc: "Guiding faculty and student inventors through patent searches, drafting, and filings." },
                { title: "National Innovation Contests", desc: "Participation in Smart India Hackathon and YUKTI innovation challenge." }
            ]
        },
        status: "published"
    },

    page_research_iedc: {
        id: "baseline-page-research-iedc",
        key: "page_research_iedc",
        title: "Innovation & Entrepreneurship Development Centre (IEDC)",
        block_type: "json",
        content: "Kerala Startup Mission (KSUM) affiliated IEDC chapter.",
        structured_data: {
            hero: {
                badge: "KSUM Chapter",
                title: "Innovation & Entrepreneurship Development Centre",
                subtitle: "Supported by Kerala Startup Mission to incubate early-stage student startups and technology prototypes."
            },
            grants: "Financial seed grants up to ₹2.0 Lakhs available for viable student hardware and software prototypes.",
            incubation_benefits: [
                "Pre-incubation workspace inside college campus.",
                "Mentorship from Kerala Startup Mission seasoned entrepreneurs.",
                "Access to Maker Lab 3D printers and prototyping equipment."
            ]
        },
        status: "published"
    },

    page_research_labs: {
        id: "baseline-page-research-labs",
        key: "page_research_labs",
        title: "Research Laboratories & Equipment",
        block_type: "json",
        content: "Advanced laboratory equipment inventory for research.",
        structured_data: {
            hero: {
                badge: "Lab Facilities",
                title: "Advanced Research Laboratories",
                subtitle: "Specialized experimental and computing facilities available for faculty and student research projects."
            },
            facilities: [
                { name: "High-Performance Computing Cluster", specs: "Multi-GPU workstations configured for deep neural network training." },
                { name: "Robotics & Microcontroller Prototyping Lab", specs: "FPGA boards, robotic arms, sensors, and PCB etching setup." },
                { name: "Concrete & Metallurgy Testing Lab", specs: "Universal Testing Machine (UTM), compression testing, and metallurgical microscopes." }
            ]
        },
        status: "published"
    },

    page_onlinepayment: {
        id: "baseline-page-onlinepayment",
        key: "page_onlinepayment",
        title: "Online Fee Payment (Root)",
        block_type: "json",
        content: "Online fee payment portal root alias.",
        structured_data: {
            title: "Online Fee Payment Gateway",
            notice: "Root alias resolving to the secure student fee payment portal."
        },
        status: "published"
    },

    page_research_slug_: {
        id: "baseline-page-research-slug-",
        key: "page_research_slug_",
        title: "Research Project / Center Detail",
        block_type: "json",
        content: "Dynamic template for research details.",
        structured_data: {
            title: "Research Project Details",
            notice: "Driven dynamically by research center and project specifications."
        },
        status: "published"
    }
};
