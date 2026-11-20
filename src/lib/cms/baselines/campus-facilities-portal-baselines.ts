import type { BaselineContentBlock } from "../content-blocks";

export const CAMPUS_FACILITIES_PORTAL_BASELINE_BLOCKS: Record<string, BaselineContentBlock> = {
    // -------------------------------------------------------------
    // PHASE 8: CAMPUS LIFE & CELLS (31 Routes)
    // -------------------------------------------------------------
    page_campus_life: {
        id: "baseline-page-campus-life",
        key: "page_campus_life",
        title: "Campus Life Overview",
        block_type: "json",
        content: "Overview of student activities, clubs, societies, and arts at JCMC SIIT.",
        structured_data: {
            hero: {
                badge: "Vibrant Community",
                title: "Life at John Cox Memorial SIIT",
                subtitle: "A balanced campus experience blending technical symposia, cultural festivals, sports championships, and social community outreach.",
                bannerImage: "/campus/cl_student_life_1779730901783.png"
            },
            pillars: [
                { title: "Technical Chapters", desc: "IEEE, ACM, IEDC, and Robotics student chapters driving hands-on innovation." },
                { title: "Cultural & Arts", desc: "Annual arts fest, music band, drama troupe, and literary debaters." },
                { title: "Physical Education", desc: "Inter-collegiate cricket, football, basketball, badminton, and athletics tournaments." },
                { title: "Social Service", desc: "NSS unit, blood donation camps, environmental clean-ups, and rural education outreach." }
            ]
        },
        status: "published"
    },

    page_campus_life_alumni: {
        id: "baseline-page-campus-life-alumni",
        key: "page_campus_life_alumni",
        title: "Alumni Association",
        block_type: "json",
        content: "Alumni association portal, alumni meet records, and global network.",
        structured_data: {
            hero: {
                badge: "Global Network",
                title: "JCMC SIIT Alumni Association",
                subtitle: "Connecting thousands of engineering graduates thriving across Silicon Valley, Europe, the Middle East, and leading Indian tech hubs."
            },
            association_details: {
                president: "Alumni President",
                secretary: "Alumni Secretary",
                registration: "Reg. No. TVM/TC/2012/CSI",
                email: "alumni@jcmcsiit.ac.in"
            },
            spotlights: [
                { name: "Rahul Varma (Batch 2018)", role: "Senior Software Engineer, Google Cloud", quote: "The foundational discipline and faculty encouragement at JCMC SIIT gave me the courage to solve hard computational challenges." },
                { name: "Divya Nair (Batch 2016)", role: "Associate Director, Ernst & Young", quote: "Beyond engineering lectures, student council leadership shaped my communication and decision-making capabilities." }
            ]
        },
        status: "published"
    },

    page_campus_life_alumni_meet: {
        id: "baseline-page-campus-life-alumni-meet",
        key: "page_campus_life_alumni_meet",
        title: "Annual Alumni Meet",
        block_type: "json",
        content: "Annual reunion meet schedules, banquet dates, and registration.",
        structured_data: {
            hero: {
                badge: "Homecoming",
                title: "Annual Alumni Reunion 2026",
                subtitle: "Reconnecting old friends, reminiscing memories, and mentoring the next generation of engineers."
            },
            upcoming_event: {
                date: "December 26, 2026",
                venue: "College Main Auditorium, JCMC SIIT Campus",
                registration_link: "/campus-life/alumni"
            }
        },
        status: "published"
    },

    page_campus_life_alumni_giving: {
        id: "baseline-page-campus-life-alumni-giving",
        key: "page_campus_life_alumni_giving",
        title: "Alumni Giving & Endowments",
        block_type: "json",
        content: "Endowment scholarship donations and lab sponsorships by alumni.",
        structured_data: {
            hero: {
                badge: "Giving Back",
                title: "Alumni Giving & Student Endowments",
                subtitle: "Empower financially underprivileged engineering students and sponsor state-of-the-art lab benches."
            },
            initiatives: [
                { name: "Merit-Cum-Means Endowment Fund", purpose: "Tuition scholarships for students with household income under ₹1.5L." },
                { name: "Maker Lab Equipment Sponsorship", purpose: "Alumni-funded 3D printers and high-end FPGA development kits." }
            ]
        },
        status: "published"
    },

    page_campus_life_nss: {
        id: "baseline-page-campus-life-nss",
        key: "page_campus_life_nss",
        title: "National Service Scheme (NSS Unit)",
        block_type: "json",
        content: "NSS Unit No. 248 activities, social camps, and village adoption.",
        structured_data: {
            hero: {
                badge: "Not Me But You",
                title: "National Service Scheme (NSS Unit 248)",
                subtitle: "Nurturing socially responsible engineers through active community service, blood donation, and rural development."
            },
            officer: {
                name: "NSS Programme Officer",
                designation: "Assistant Professor & PO Unit 248",
                phone: "0471 2550474",
                email: "nss@jcmcsiit.ac.in"
            },
            activities: [
                { title: "Annual 7-Day Special Camping", desc: "Community sanitation, rainwater harvesting units, and public library renovation in adopted village." },
                { title: "Mega Blood Donation Drives", desc: "Biannual voluntary blood donation camps in association with Medical College Hospital, Thiruvananthapuram." },
                { title: "Punarnava Environmental Drives", desc: "Campus organic farming, sapling planting, and plastic eradication drives." }
            ]
        },
        status: "published"
    },

    page_campus_life_student_support_arts_committee: {
        id: "baseline-page-campus-life-student-support-arts-committee",
        key: "page_campus_life_student_support_arts_committee",
        title: "Arts & Cultural Committee",
        block_type: "json",
        content: "Annual cultural festival, arts competitions, and talent promotion.",
        structured_data: {
            hero: {
                badge: "Cultural Fest",
                title: "Arts & Cultural Committee",
                subtitle: "Fostering creative expressions, classical dance, music, debate, and inter-collegiate cultural fest participation."
            },
            annual_fest: "TARANG — The Annual Inter-Departmental Cultural Extravaganza"
        },
        status: "published"
    },

    page_campus_life_student_support_clubs_alumni: {
        id: "baseline-page-campus-life-student-support-clubs-alumni",
        key: "page_campus_life_student_support_clubs_alumni",
        title: "Student Alumni Interaction Cell",
        block_type: "json",
        content: "Student-led cell connecting students with alumni mentors.",
        structured_data: {
            title: "Student Alumni Interaction Cell",
            activities: ["Webinars with global tech leads", "One-on-one resume reviews", "Mock tech interviews"]
        },
        status: "published"
    },

    page_campus_life_student_support_clubs_counselling: {
        id: "baseline-page-campus-life-student-support-clubs-counselling",
        key: "page_campus_life_student_support_clubs_counselling",
        title: "Student Counselling & Wellness Centre",
        block_type: "json",
        content: "Professional psychological counselling and wellness support.",
        structured_data: {
            hero: {
                badge: "Mental Wellness",
                title: "Student Counselling & Mental Health Centre",
                subtitle: "Confidential guidance by certified psychological counselors to help students manage stress, anxiety, and academic pressure."
            },
            counselor: {
                name: "Resident Student Counselor",
                schedule: "Monday, Wednesday, Friday (2:00 PM – 5:00 PM)",
                helpline: "+91 9496 981 777"
            }
        },
        status: "published"
    },

    page_campus_life_student_support_clubs_energy: {
        id: "baseline-page-campus-life-student-support-clubs-energy",
        key: "page_campus_life_student_support_clubs_energy",
        title: "Energy & Conservation Club",
        block_type: "json",
        content: "Promoting green campus initiatives, solar audits, and energy conservation.",
        structured_data: {
            title: "Energy & Green Campus Club",
            initiatives: ["Campus solar power audit", "LED light conversion drive", "National Energy Conservation Day campaigns"]
        },
        status: "published"
    },

    page_campus_life_student_support_clubs_plantations: {
        id: "baseline-page-campus-life-student-support-clubs-plantations",
        key: "page_campus_life_student_support_clubs_plantations",
        title: "Bhoomi & Plantation Club",
        block_type: "json",
        content: "Afforestation, herbal garden maintenance, and campus biodiversity.",
        structured_data: {
            title: "Bhoomi & Environmental Plantation Club",
            initiatives: ["Medicinal herb garden curation", "Tree planting along campus perimeter", "Eco-friendly composting units"]
        },
        status: "published"
    },

    page_campus_life_student_support_clubs_pta: {
        id: "baseline-page-campus-life-student-support-clubs-pta",
        key: "page_campus_life_student_support_clubs_pta",
        title: "Parent-Teacher Association (PTA)",
        block_type: "json",
        content: "PTA executive committee, general body meetings, and student welfare.",
        structured_data: {
            hero: {
                badge: "Parent Partnership",
                title: "Parent-Teacher Association (PTA)",
                subtitle: "Active collaboration between parents, faculty, and administration to maintain high academic and infrastructural standards."
            },
            executive: {
                president: "Dr. Principal (Ex-Officio)",
                vicePresident: "Elected Parent Representative",
                secretary: "Senior Faculty Member"
            }
        },
        status: "published"
    },

    page_campus_life_student_support_clubs_scholarship: {
        id: "baseline-page-campus-life-student-support-clubs-scholarship",
        key: "page_campus_life_student_support_clubs_scholarship",
        title: "Scholarship Facilitation Cell",
        block_type: "json",
        content: "Government and private scholarship application processing.",
        structured_data: {
            title: "Scholarship Facilitation Cell",
            schemes: ["e-Grantz (SC/ST/OEC/OBC)", "Post Matric Scholarship", "Central Sector Scholarship (CSS)", "Pragati & Saksham Scholarships (AICTE)"]
        },
        status: "published"
    },

    page_campus_life_student_support_clubs_scm: {
        id: "baseline-page-campus-life-student-support-clubs-scm",
        key: "page_campus_life_student_support_clubs_scm",
        title: "Student Christian Movement (SCM)",
        block_type: "json",
        content: "Spiritual fellowship, morning chapel devotions, and moral values.",
        structured_data: {
            hero: {
                badge: "Spiritual Fellowship",
                title: "Student Christian Movement (SCM)",
                subtitle: "Morning chapel services, value education seminars, carol service, and compassionate charity outreach."
            },
            staff_advisor: "Rev. Bursar & Faculty Coordinators"
        },
        status: "published"
    },

    page_campus_life_student_support_grievance_aicte_feedback: {
        id: "baseline-page-campus-life-student-support-grievance-aicte-feedback",
        key: "page_campus_life_student_support_grievance_aicte_feedback",
        title: "AICTE Online Student Feedback Portal",
        block_type: "json",
        content: "Mandatory statutory AICTE student feedback portal instructions.",
        structured_data: {
            hero: {
                badge: "Statutory Portal",
                title: "AICTE Student & Faculty Feedback Portal",
                subtitle: "Direct access to AICTE's national portal for institutional performance and curriculum feedback."
            },
            portal_url: "https://www.aicte-india.org/feedback/index.php"
        },
        status: "published"
    },

    page_campus_life_student_support_grievance_dac: {
        id: "baseline-page-campus-life-student-support-grievance-dac",
        key: "page_campus_life_student_support_grievance_dac",
        title: "Departmental Advisory Committee (DAC)",
        block_type: "json",
        content: "Departmental academic grievances and student advisory meetings.",
        structured_data: {
            title: "Departmental Advisory Committee (DAC)",
            functions: ["Review of course syllabus coverage", "Lab practical readiness", "Assessment moderation"]
        },
        status: "published"
    },

    page_campus_life_student_support_grievance_icc: {
        id: "baseline-page-campus-life-student-support-grievance-icc",
        key: "page_campus_life_student_support_grievance_icc",
        title: "Internal Complaints Committee (ICC)",
        block_type: "json",
        content: "Statutory POSH compliance committee safeguarding women on campus.",
        structured_data: {
            hero: {
                badge: "POSH Statutory Cell",
                title: "Internal Complaints Committee (ICC)",
                subtitle: "Formed under the Sexual Harassment of Women at Workplace Act 2013 to ensure a safe, dignified campus environment."
            },
            helpline: "icc@jcmcsiit.ac.in | 0471 2550474",
            presiding_officer: "Senior Female Professor"
        },
        status: "published"
    },

    page_campus_life_student_support_grievance_online: {
        id: "baseline-page-campus-life-student-support-grievance-online",
        key: "page_campus_life_student_support_grievance_online",
        title: "Online Grievance Submission Portal",
        block_type: "json",
        content: "Digital grievance submission gateway for students and staff.",
        structured_data: {
            hero: {
                badge: "Confidential Redressal",
                title: "Online Grievance Redressal Portal",
                subtitle: "Submit academic, infrastructural, or administrative grievances directly to the Principal and Monitoring Committee."
            },
            portal_email: "grievance@jcmcsiit.ac.in"
        },
        status: "published"
    },

    page_campus_life_student_support_grievance_sgrc: {
        id: "baseline-page-campus-life-student-support-grievance-sgrc",
        key: "page_campus_life_student_support_grievance_sgrc",
        title: "Student Grievance Redressal Committee (SGRC)",
        block_type: "json",
        content: "Statutory University & AICTE Student Grievance Redressal Committee.",
        structured_data: {
            hero: {
                badge: "Statutory Redressal",
                title: "Student Grievance Redressal Committee (SGRC)",
                subtitle: "Constituted in accordance with AICTE regulations for transparent grievance resolution."
            },
            chairperson: "Dr. Principal (Ex-Officio)",
            committee_members: ["Senior Faculty Members", "Student Representative", "University Ombudsperson Nominee"]
        },
        status: "published"
    },

    page_campus_life_student_support_ieee: {
        id: "baseline-page-campus-life-student-support-ieee",
        key: "page_campus_life_student_support_ieee",
        title: "IEEE Student Branch",
        block_type: "json",
        content: "IEEE Student Branch activities, technical paper workshops, and robotics symposia.",
        structured_data: {
            hero: {
                badge: "IEEE STB10082",
                title: "IEEE Student Branch",
                subtitle: "Affiliated to IEEE Kerala Section. Conducting technical workshops, coding bootcamps, and international paper presentations."
            },
            counselor: "Senior Faculty Counselor (ECE/EEE)"
        },
        status: "published"
    },

    page_campus_life_student_support_placement: {
        id: "baseline-page-campus-life-student-support-placement",
        key: "page_campus_life_student_support_placement",
        title: "Student Placement Training Committee",
        block_type: "json",
        content: "Student volunteer coordinators assisting CGPU placement drives.",
        structured_data: {
            title: "Student Placement Training Volunteers",
            functions: ["Company drive logistics coordination", "Student attendance registration", "Lab setup for online aptitude tests"]
        },
        status: "published"
    },

    page_campus_life_student_support_sports: {
        id: "baseline-page-campus-life-student-support-sports",
        key: "page_campus_life_student_support_sports",
        title: "Sports & Physical Education",
        block_type: "json",
        content: "Sports infrastructure, athletic championships, and university tournaments.",
        structured_data: {
            hero: {
                badge: "Physical Excellence",
                title: "Sports & Athletic Championships",
                subtitle: "Full-sized outdoor football grounds, basketball courts, badminton courts, and indoor table tennis facilities."
            },
            director: {
                name: "Director of Physical Education",
                phone: "0471 2550474",
                email: "sports@jcmcsiit.ac.in"
            },
            facilities: ["Standard Football & Cricket Field", "Concrete Basketball Court", "Indoor Badminton & Table Tennis Arena", "Gymnasium & Fitness Centre"]
        },
        status: "published"
    },

    page_campus_life_student_support_students_council: {
        id: "baseline-page-campus-life-student-support-students-council",
        key: "page_campus_life_student_support_students_council",
        title: "College Students' Council",
        block_type: "json",
        content: "Democratic students' council representing student body welfare.",
        structured_data: {
            hero: {
                badge: "Student Voice",
                title: "College Students' Council",
                subtitle: "Democratically elected representatives organizing campus arts, technical fests, sports meets, and student advocacy."
            },
            council_positions: ["Chairman", "Vice Chairperson", "General Secretary", "Magazine Editor", "Arts Club Secretary", "Sports Secretary"]
        },
        status: "published"
    },

    page_cells_anti_narcotic: {
        id: "baseline-page-cells-anti-narcotic",
        key: "page_cells_anti_narcotic",
        title: "Anti-Narcotic Action Cell",
        block_type: "json",
        content: "Vimukthi Kerala Government anti-narcotic awareness and vigil committee.",
        structured_data: {
            hero: {
                badge: "Drug-Free Campus",
                title: "Anti-Narcotic Action Cell (Vimukthi)",
                subtitle: "Vigilance committee maintaining a zero-tolerance policy against tobacco, alcohol, and prohibited substances on campus."
            },
            coordinator: "Senior Faculty Coordinator",
            helpline: "Toll-Free Excise Helpline: 14405 | College Cell: 0471 2550474"
        },
        status: "published"
    },

    page_cells_anti_ragging: {
        id: "baseline-page-cells-anti-ragging",
        key: "page_cells_anti_ragging",
        title: "Statutory Anti-Ragging Cell",
        block_type: "json",
        content: "Anti-ragging squad, committee roster, and national toll-free helpline.",
        structured_data: {
            hero: {
                badge: "Zero Tolerance",
                title: "Statutory Anti-Ragging Cell & Squad",
                subtitle: "24x7 vigil across hostels, canteen, and bus transit points ensuring a safe, ragging-free campus."
            },
            national_helpline: "1800-180-5522 (24x7 Toll Free)",
            college_helpline: "+91 9496 981 777"
        },
        status: "published"
    },

    page_cells_grievance_faculty: {
        id: "baseline-page-cells-grievance-faculty",
        key: "page_cells_grievance_faculty",
        title: "Faculty Grievance Redressal Cell",
        block_type: "json",
        content: "Faculty and staff internal grievance redressal committee.",
        structured_data: {
            title: "Faculty Grievance Redressal Cell",
            objective: "Transparent mechanism for hearing and resolving teaching and non-teaching staff grievances."
        },
        status: "published"
    },

    page_cells_iedc: {
        id: "baseline-page-cells-iedc",
        key: "page_cells_iedc",
        title: "IEDC Student Cell",
        block_type: "json",
        content: "Innovation and Entrepreneurship Development Cell activities.",
        structured_data: {
            title: "IEDC Student Innovation Cell",
            activities: ["Annual Idea Pitch Competition", "Maker Space Prototyping", "Kerala Startup Mission Mentoring"]
        },
        status: "published"
    },

    page_cells_ieee: {
        id: "baseline-page-cells-ieee",
        key: "page_cells_ieee",
        title: "IEEE Technical Cell",
        block_type: "json",
        content: "IEEE technical society activities and conferences.",
        structured_data: {
            title: "IEEE Technical Society Cell",
            societies: ["IEEE Computer Society", "IEEE Power & Energy Society (PES)", "IEEE Robotics & Automation Society"]
        },
        status: "published"
    },

    page_cells_iiic: {
        id: "baseline-page-cells-iiic",
        key: "page_cells_iiic",
        title: "Industry Institute Interaction Cell (IIIC)",
        block_type: "json",
        content: "Industry MoUs, corporate guest lectures, and student internships.",
        structured_data: {
            hero: {
                badge: "Corporate Bridge",
                title: "Industry Institute Interaction Cell (IIIC)",
                subtitle: "Facilitating corporate MoUs, live industry projects, sabbatical training for faculty, and guest lectures by industry experts."
            },
            partners: ["Keltron", "HLL Lifecare", "Kerala Minerals and Metals", "Travancore Titanium Products", "BSNL"]
        },
        status: "published"
    },

    page_cells_research_development: {
        id: "baseline-page-cells-research-development",
        key: "page_cells_research_development",
        title: "Research & Development Cell",
        block_type: "json",
        content: "R&D cell policies, seed money grants, and patent facilitation.",
        structured_data: {
            title: "Research & Development Cell",
            grants: "Faculty seed funding up to ₹50,000/- for experimental setups and patent filing assistance."
        },
        status: "published"
    },

    page_cells_women_empowerment: {
        id: "baseline-page-cells-women-empowerment",
        key: "page_cells_women_empowerment",
        title: "Women Empowerment Cell",
        block_type: "json",
        content: "Empowering female students and staff through leadership workshops and health awareness.",
        structured_data: {
            hero: {
                badge: "Equality & Dignity",
                title: "Women Empowerment Cell",
                subtitle: "Organizing gender sensitization seminars, women in tech coding bootcamps, and physical self-defense workshops."
            },
            coordinator: "Senior Female Faculty Member"
        },
        status: "published"
    },

    // -------------------------------------------------------------
    // PHASE 9: FACILITIES (9 Routes)
    // -------------------------------------------------------------
    page_facilities: {
        id: "baseline-page-facilities",
        key: "page_facilities",
        title: "Campus Facilities Overview",
        block_type: "json",
        content: "Comprehensive infrastructure and modern campus facilities overview.",
        structured_data: {
            hero: {
                badge: "Modern Infrastructure",
                title: "World-Class Campus Facilities",
                subtitle: "Spread across 25 acres in Kannammoola, Thiruvananthapuram, featuring high-speed digital infrastructure, high-tech labs, and student comforts.",
                bannerImage: "/campus/featured_banner.png"
            },
            facilities: [
                { name: "Smart Classrooms", desc: "Interactive smartboards, digital audio systems, and high-speed Wi-Fi.", link: "/facilities/campus" },
                { name: "Central Library", desc: "30,000+ volumes, IEEE e-journals, DELNET portal, and digital reading room.", link: "/facilities/library" },
                { name: "Advanced Computing Labs", desc: "10 Gbps fiber network, multi-OS clusters, and licensed software suites.", link: "/facilities/internet-lab" },
                { name: "Hostels", desc: "Comfortable residential hostels for boys and girls with 24x7 security.", link: "/facilities/hostel" },
                { name: "College Fleet Transport", desc: "Safe, punctual bus routes covering major parts of Thiruvananthapuram.", link: "/facilities/transportation" },
                { name: "Engineering Workshops", desc: "Foundry, machine shop, CNC machines, and electrical lab infrastructure.", link: "/facilities/workshop" }
            ]
        },
        status: "published"
    },

    page_facilities_campus: {
        id: "baseline-page-facilities-campus",
        key: "page_facilities_campus",
        title: "Campus & Smart Classrooms",
        block_type: "json",
        content: "Campus master plan, green acreage, and multimedia smart classrooms.",
        structured_data: {
            hero: {
                badge: "25-Acre Green Campus",
                title: "Campus Architecture & Smart Classrooms",
                subtitle: "Centrally located at Kannammoola, just 4 km from Central Railway Station, featuring modern multi-storeyed academic blocks."
            },
            specs: [
                { item: "Total Campus Area", value: "25 Green Acres" },
                { item: "Built-up Academic Area", value: "2,50,000+ Sq. Ft." },
                { item: "Smart Classrooms", value: "28 Multimedia Rooms" },
                { item: "Auditorium Seating", value: "1,200 Capacity" }
            ]
        },
        status: "published"
    },

    page_facilities_canteen: {
        id: "baseline-page-facilities-canteen",
        key: "page_facilities_canteen",
        title: "Cafeteria & Canteen",
        block_type: "json",
        content: "Hygienic campus cafeteria and meal plans.",
        structured_data: {
            hero: {
                badge: "Hygienic Food",
                title: "Campus Cafeteria & Canteen",
                subtitle: "Providing wholesome, subsidized meals, Kerala traditional thalis, fresh juices, and snacks in a spacious dining hall."
            },
            hours: "7:30 AM – 6:00 PM (Monday to Saturday)",
            capacity: "350 Students Seated Concurrently"
        },
        status: "published"
    },

    page_facilities_conference_hall: {
        id: "baseline-page-facilities-conference-hall",
        key: "page_facilities_conference_hall",
        title: "Air-Conditioned Conference Halls",
        block_type: "json",
        content: "State-of-the-art seminar halls and executive conference rooms.",
        structured_data: {
            hero: {
                badge: "Executive Seminars",
                title: "Conference Halls & Auditorium",
                subtitle: "Fully air-conditioned seminar halls equipped with HD laser projectors, video conferencing facilities, and surround audio."
            },
            halls: [
                { name: "John Cox Memorial Main Auditorium", capacity: "1,200 Seats", image: "/img/Conference%20Hall/8.jpg" },
                { name: "APJ Abdul Kalam Seminar Hall", capacity: "250 Seats", image: "/img/08.jpg" },
                { name: "Board Conference Room", capacity: "40 Seats", image: "/img/09.jpg" }
            ]
        },
        status: "published"
    },

    page_facilities_hostel: {
        id: "baseline-page-facilities-hostel",
        key: "page_facilities_hostel",
        title: "Student Hostel Accommodations",
        block_type: "json",
        content: "Residential facilities for boys and girls.",
        structured_data: {
            hero: {
                badge: "Home Away From Home",
                title: "Student Hostels & Accommodations",
                subtitle: "Secure on-campus residential hostels providing furnished rooms, study halls, high-speed Wi-Fi, and nutritious mess food."
            },
            hostels: [
                { name: "St. Thomas Men's Hostel", type: "Boys", capacity: "180 Residents", wardenPhone: "0471 2550474", image: "/img/College/1.jpg" },
                { name: "Mother Teresa Women's Hostel", type: "Girls", capacity: "220 Residents", wardenPhone: "0471 2550474", image: "/img/College/2.jpg" }
            ]
        },
        status: "published"
    },

    page_facilities_internet_lab: {
        id: "baseline-page-facilities-internet-lab",
        key: "page_facilities_internet_lab",
        title: "Central Computing & Internet Lab",
        block_type: "json",
        content: "Central high-speed computing lab and fiber internet gateway.",
        structured_data: {
            hero: {
                badge: "High-Speed Connectivity",
                title: "Central Computing & Internet Facility",
                subtitle: "Equipped with 300+ networked desktop workstations, dedicated 1 Gbps leased line internet, and cloud development suites."
            },
            bandwidth: "1 Gbps Dedicated Optical Fiber Leased Line (BSNL & RailWire)"
        },
        status: "published"
    },

    page_facilities_library: {
        id: "baseline-page-facilities-library",
        key: "page_facilities_library",
        title: "Central Library & Information Centre",
        block_type: "json",
        content: "Central library holdings, digital e-journals, Knimbus mLibrary, DELNET, and lending rules.",
        structured_data: {
            hero: {
                badge: "Knowledge Hub",
                title: "Central Library & Information Centre",
                subtitle: "A modern gateway to knowledge offering over 25,000+ volumes, 500+ e-journals, and 24/7 digital access through premier research networks including Knimbus, DELNET, and NDLI."
            },
            stats: [
                { label: "Physical Volumes", value: "25,000+" },
                { label: "E-Journals", value: "500+" },
                { label: "Digital Access", value: "24/7" },
                { label: "Reading Capacity", value: "200+" }
            ],
            portals: [
                {
                    name: "Knimbus Digital Library Platform",
                    tag: "Remote e-Library Portal",
                    description: "Access college-subscribed e-books, international journals, curated course materials, and multimedia learning modules from anywhere via the Knimbus mLibrary web and mobile portal.",
                    features: ["Single sign-on access to all subscribed digital collections", "Dedicated mobile app support for iOS and Android", "Off-campus 24/7 research access for faculty and students", "AI-driven search across peer-reviewed publications"],
                    url: "https://www.knimbus.com",
                    badge: "Active Subscription",
                    color: "violet"
                },
                {
                    name: "DELNET (Developing Library Network)",
                    tag: "Inter-Library Network",
                    description: "Inter-library loans, union catalogues, document delivery services, and bibliographic databases connecting more than 7,500 member libraries across India and abroad.",
                    features: ["Union Catalogue of Books & Periodicals (over 3.5 crore records)", "Inter-Library Loan & Document Delivery Services", "Union List of Current Serials and CD-ROM Databases", "Direct article requests and full-text delivery"],
                    url: "https://www.delnet.in",
                    badge: "Institutional Member",
                    color: "emerald"
                },
                {
                    name: "National Digital Library of India (NDLI)",
                    tag: "National Repository",
                    description: "Virtual repository of learning resources with single-window search facility developed by IIT Kharagpur under MHRD / Ministry of Education, Government of India.",
                    features: ["Over 10+ crore educational assets in multiple languages", "School, undergraduate, postgraduate, and research levels", "Free access to thesis, video lectures, and simulation tools", "Institutional club activities and knowledge webinars"],
                    url: "https://ndl.iitkgp.ac.in",
                    badge: "Govt. of India",
                    color: "blue"
                }
            ],
            physical_features: [
                "Separate reference and reading sections",
                "Dedicated periodical section with national and international journals",
                "Book bank facility for economically weaker students",
                "Air-conditioned digital library with 50+ terminals",
                "Comfortable seating arrangements and silent study zones"
            ],
            digital_features: [
                "Knimbus Digital Library Platform – mLibrary remote e-access to thousands of e-books and e-journals",
                "DELNET (Developing Library Network) membership for inter-library borrowing and union catalogue discovery",
                "National Digital Library of India (NDLI) institutional access",
                "IEEE Xplore, Springer, and NPTEL online course and lecture access",
                "Question paper archives and previous year solutions for all engineering branches",
                "Automated barcode issue and return tracking system"
            ],
            librarian: {
                name: "Chief Librarian",
                phone: "0471 2550474 (Ext. 120)",
                hours: "8:30 AM – 5:30 PM (Monday to Saturday)"
            }
        },
        status: "published"
    },

    page_facilities_transportation: {
        id: "baseline-page-facilities-transportation",
        key: "page_facilities_transportation",
        title: "College Fleet & Transport Routes",
        block_type: "json",
        content: "Fleet bus routes, timing schedules, and driver contact numbers.",
        structured_data: {
            hero: {
                badge: "Safe Transit",
                title: "College Transportation & Bus Routes",
                subtitle: "Fleet of modern college buses operating across all major residential zones of Thiruvananthapuram district."
            },
            officer: {
                name: "Transport Officer",
                phone: "9496 981 777",
                vehicle_reg: "KL 01 AW 7764 (Bus #1)"
            },
            routes: [
                { routeNo: "Route 1", origin: "Attingal / Kazhakkoottam", stops: ["Attingal", "Mangalapuram", "Technopark", "Ulloor", "Kannammoola"] },
                { routeNo: "Route 2", origin: "Neyyattinkara / Balaramapuram", stops: ["Neyyattinkara", "Balaramapuram", "Pravachambalam", "Karamana", "Pattom"] },
                { routeNo: "Route 3", origin: "Nedumangad / Peroorkada", stops: ["Nedumangad", "Vazhayila", "Peroorkada", "Kowdiar", "Pattom", "Kannammoola"] }
            ]
        },
        status: "published"
    },

    page_facilities_workshop: {
        id: "baseline-page-facilities-workshop",
        key: "page_facilities_workshop",
        title: "Central Engineering Workshops",
        block_type: "json",
        content: "Mechanical and electrical central engineering workshops.",
        structured_data: {
            hero: {
                badge: "Experiential Engineering",
                title: "Central Engineering Workshops",
                subtitle: "Heavy-duty industrial trade workshops equipping first-year and core branch students with foundational fabrication skills."
            },
            shops: ["Fitting Trade Shop", "Carpentry & Pattern Making", "Welding & Sheet Metal Shop", "Foundry & Casting Shop", "Machine Tool & Lathe Shop"]
        },
        status: "published"
    },

    // -------------------------------------------------------------
    // PHASE 10: NEWS, EVENTS, GALLERY, DOWNLOADS & LEGAL (26 Routes)
    // -------------------------------------------------------------
    page_gallery: {
        id: "baseline-page-gallery",
        key: "page_gallery",
        title: "Photo & Media Gallery",
        block_type: "json",
        content: "Campus photo gallery, events imagery, and historic moments.",
        structured_data: {
            hero: {
                badge: "Moments Captured",
                title: "Photo & Media Gallery",
                subtitle: "Glimpses of academic convocation, technical symposia, sports meets, and life at JCMC SIIT."
            }
        },
        status: "published"
    },

    page_news_events_gallery: {
        id: "baseline-page-news-events-gallery",
        key: "page_news_events_gallery",
        title: "Campus Photo Gallery",
        block_type: "json",
        content: "Campus photo gallery alias.",
        structured_data: {
            title: "Campus Gallery",
            notice: "Displays approved institutional photo albums and event imagery."
        },
        status: "published"
    },

    page_news_events_events: {
        id: "baseline-page-news-events-events",
        key: "page_news_events_events",
        title: "Campus Events & Conferences",
        block_type: "json",
        content: "Upcoming and past campus events calendar.",
        structured_data: {
            hero: {
                badge: "Campus Happenings",
                title: "Conferences, Seminars & Events",
                subtitle: "Stay updated on upcoming technical symposia, national conferences, alumni meets, and graduation ceremonies."
            }
        },
        status: "published"
    },

    page_news_events_events_slug_: {
        id: "baseline-page-news-events-events-slug-",
        key: "page_news_events_events_slug_",
        title: "Event Detail Template",
        block_type: "json",
        content: "Dynamic template for individual event details.",
        structured_data: {
            title: "Event Details",
            notice: "Driven dynamically by public.events database table."
        },
        status: "published"
    },

    page_news_events_news: {
        id: "baseline-page-news-events-news",
        key: "page_news_events_news",
        title: "Campus News & Announcements",
        block_type: "json",
        content: "Official college news releases, notices, and press reports.",
        structured_data: {
            hero: {
                badge: "Official Press",
                title: "College News & Announcements",
                subtitle: "Latest institutional milestones, university examination notifications, and faculty achievements."
            }
        },
        status: "published"
    },

    page_news_events_news_slug_: {
        id: "baseline-page-news-events-news-slug-",
        key: "page_news_events_news_slug_",
        title: "News Article Detail",
        block_type: "json",
        content: "Dynamic template for individual news article.",
        structured_data: {
            title: "News Article",
            notice: "Driven dynamically by public.news database table."
        },
        status: "published"
    },

    page_news_events_news_admission_2026: {
        id: "baseline-page-news-events-news-admission-2026",
        key: "page_news_events_news_admission_2026",
        title: "News: B.Tech Admissions 2026 Announced",
        block_type: "json",
        content: "Press announcement regarding commencement of B.Tech 2026 admissions.",
        structured_data: {
            title: "B.Tech Admissions 2026 Commences at JCMC SIIT",
            date: "May 10, 2026",
            summary: "John Cox Memorial CSI Institute of Technology opens applications for B.Tech and Diploma merit admissions."
        },
        status: "published"
    },

    page_news_events_news_job_fair_26: {
        id: "baseline-page-news-events-news-job-fair-26",
        key: "page_news_events_news_job_fair_26",
        title: "News: Mega Job Fair 2026",
        block_type: "json",
        content: "Report on the Mega Job Fair organized by CGPU.",
        structured_data: {
            title: "Mega Job Fair 2026 Hosted at JCMC SIIT Campus",
            date: "March 20, 2026",
            summary: "Over 40 leading corporations participated offering placements to engineering graduates."
        },
        status: "published"
    },

    page_news_events_news_nba_accredited: {
        id: "baseline-page-news-events-news-nba-accredited",
        key: "page_news_events_news_nba_accredited",
        title: "News: National Accreditation Milestone",
        block_type: "json",
        content: "Institutional quality assurance and accreditation update.",
        structured_data: {
            title: "Institutional Quality & NBA Compliance Milestone",
            date: "January 15, 2026",
            summary: "JCMC SIIT continues its strategic pursuit of outcome-based education and institutional accreditations."
        },
        status: "published"
    },

    page_news_events_news_ncriesr_25: {
        id: "baseline-page-news-events-news-ncriesr-25",
        key: "page_news_events_news_ncriesr_25",
        title: "News: NCRIESR National Conference",
        block_type: "json",
        content: "National Conference on Recent Innovations in Engineering Science and Research.",
        structured_data: {
            title: "National Conference NCRIESR Successfully Concluded",
            date: "November 28, 2025",
            summary: "Scholars from over 25 engineering institutions presented technical papers."
        },
        status: "published"
    },

    page_news_events_news_placed_students: {
        id: "baseline-page-news-events-news-placed-students",
        key: "page_news_events_news_placed_students",
        title: "News: Outstanding Campus Placements 2025",
        block_type: "json",
        content: "Celebration of students placed in leading IT and core companies.",
        structured_data: {
            title: "180+ Students Placed in Leading Tech Multinationals",
            date: "April 02, 2025",
            summary: "TCS, Infosys, Cognizant, and IBS Software recruit graduates with top packages."
        },
        status: "published"
    },

    page_news_events_news_power_quiz_winners: {
        id: "baseline-page-news-events-news-power-quiz-winners",
        key: "page_news_events_news_power_quiz_winners",
        title: "News: KSEB Power Quiz Winners",
        block_type: "json",
        content: "JCMC SIIT students win top honours at State Power Quiz.",
        structured_data: {
            title: "JCMC SIIT Students Clinch Trophy in KSEB Power Quiz",
            date: "October 12, 2025",
            summary: "Department of Electrical Engineering students emerge victorious at district level."
        },
        status: "published"
    },

    page_accessibility: {
        id: "baseline-page-accessibility",
        key: "page_accessibility",
        title: "Accessibility Statement",
        block_type: "json",
        content: "Web accessibility standards statement (WCAG 2.1 AA).",
        structured_data: {
            title: "Digital Accessibility Statement",
            compliance: "WCAG 2.1 Level AA Compliant",
            commitment: "John Cox Memorial CSI Institute of Technology is dedicated to providing an accessible, inclusive digital web experience for all students, prospective applicants, and individuals with disabilities."
        },
        status: "published"
    },

    page_contact: {
        id: "baseline-page-contact",
        key: "page_contact",
        title: "Contact Us & Campus Location",
        block_type: "json",
        content: "Official campus address, contact numbers, email addresses, and location map.",
        structured_data: {
            hero: {
                badge: "Reach Out",
                title: "Contact JCMC SIIT",
                subtitle: "We are located at Kannammoola, Thiruvananthapuram, Kerala. Reach out to our admissions desk or administrative offices."
            },
            address: {
                line1: "John Cox Memorial C.S.I Institute of Technology",
                line2: "Kannammoola, Thiruvananthapuram – 695 011",
                state: "Kerala, India"
            },
            contacts: [
                { label: "College Office Phone", value: "0471 2550474, 2550777" },
                { label: "Admissions Helpline", value: "+91 9496 981 777" },
                { label: "Principal's Office Email", value: "principal@jcmcsiit.ac.in" },
                { label: "General Inquiries", value: "info@jcmcsiit.ac.in" }
            ],
            map_embed_url: "https://maps.google.com/maps?q=John+Cox+Memorial+CSI+Institute+of+Technology&t=&z=15&ie=UTF8&iwloc=&output=embed"
        },
        status: "published"
    },

    page_copyright: {
        id: "baseline-page-copyright",
        key: "page_copyright",
        title: "Copyright Notice",
        block_type: "json",
        content: "Institutional copyright notice and intellectual property rights.",
        structured_data: {
            title: "Copyright Notice & Intellectual Property",
            holder: "John Cox Memorial C.S.I Institute of Technology (JCMC SIIT)",
            year: "2026",
            notice: "All rights reserved. All content, images, graphics, audio, video, and textual material appearing on this website are protected under Indian and international copyright laws."
        },
        status: "published"
    },

    page_downloads_resources_alumni: {
        id: "baseline-page-downloads-resources-alumni",
        key: "page_downloads_resources_alumni",
        title: "Downloads: Alumni Membership Form",
        block_type: "json",
        content: "Alumni registration and membership application forms.",
        structured_data: {
            title: "Alumni Membership & Registration Forms",
            downloadUrl: "/documents/mandatory-disclosure.pdf"
        },
        status: "published"
    },

    page_downloads_resources_directory: {
        id: "baseline-page-downloads-resources-directory",
        key: "page_downloads_resources_directory",
        title: "Downloads: Internal Phone Directory",
        block_type: "json",
        content: "Campus department extensions and emergency directory.",
        structured_data: {
            title: "Internal Campus Telephone Directory",
            downloadUrl: "/documents/mandatory-disclosure.pdf"
        },
        status: "published"
    },

    page_downloads_resources_library: {
        id: "baseline-page-downloads-resources-library",
        key: "page_downloads_resources_library",
        title: "Downloads: Library Requisition Forms",
        block_type: "json",
        content: "Library card registration and book requisition forms.",
        structured_data: {
            title: "Library Application & Membership Forms",
            downloadUrl: "/documents/mandatory-disclosure.pdf"
        },
        status: "published"
    },

    page_downloads_resources_map: {
        id: "baseline-page-downloads-resources-map",
        key: "page_downloads_resources_map",
        title: "Downloads: Campus Route Map",
        block_type: "json",
        content: "Downloadable high-resolution campus route map.",
        structured_data: {
            title: "Campus Route Map & Transit Chart",
            downloadUrl: "/img/Route%20Map.jpg"
        },
        status: "published"
    },

    page_general_5717_ashok_leyland_pricol_pdf: {
        id: "baseline-page-general-5717-ashok-leyland-pricol-pdf",
        key: "page_general_5717_ashok_leyland_pricol_pdf",
        title: "Statutory Vehicle Calibration Document",
        block_type: "json",
        content: "Statutory Vehicle Calibration Certificate (Ashok Leyland Pricol).",
        structured_data: {
            title: "Vehicle Calibration Certificate (5717 Ashok Leyland)",
            notice: "Official Motor Vehicles Department speed limiter calibration documentation."
        },
        status: "published"
    },

    page_general_kl01aw7764: {
        id: "baseline-page-general-kl01aw7764",
        key: "page_general_kl01aw7764",
        title: "College Fleet Vehicle Record (KL01AW7764)",
        block_type: "json",
        content: "Transport fleet registration documentation.",
        structured_data: {
            title: "Transport Fleet Vehicle Record — KL-01-AW-7764",
            notice: "Insurance, fitness certificate, and route permit records for College Bus #1."
        },
        status: "published"
    },

    page_non_discrimination: {
        id: "baseline-page-non-discrimination",
        key: "page_non_discrimination",
        title: "Non-Discrimination Policy",
        block_type: "json",
        content: "Equal opportunity and institutional non-discrimination policy.",
        structured_data: {
            title: "Equal Opportunity & Non-Discrimination Policy",
            policy: "John Cox Memorial CSI Institute of Technology admits students of any race, religion, color, national or ethnic origin, gender, or disability to all the rights, privileges, programs, and activities generally accorded or made available to students at the institution."
        },
        status: "published"
    },

    page_privacy: {
        id: "baseline-page-privacy",
        key: "page_privacy",
        title: "Privacy Policy",
        block_type: "json",
        content: "Institutional website privacy policy and data protection terms.",
        structured_data: {
            title: "Institutional Privacy Policy",
            statement: "This policy describes how John Cox Memorial CSI Institute of Technology collects, uses, and protects student and visitor personal information through our online portals."
        },
        status: "published"
    },

    page_search: {
        id: "baseline-page-search",
        key: "page_search",
        title: "Website Search Portal",
        block_type: "json",
        content: "Universal search interface for academic courses, faculty, and departments.",
        structured_data: {
            title: "Universal Institutional Search",
            notice: "Search across courses, departments, faculty profiles, and institutional notices."
        },
        status: "published"
    },

    page_terms: {
        id: "baseline-page-terms",
        key: "page_terms",
        title: "Terms of Service",
        block_type: "json",
        content: "Website terms of use and acceptable digital conduct.",
        structured_data: {
            title: "Website Terms of Use & Service",
            statement: "By accessing and using this institutional website, users agree to comply with all applicable terms, digital guidelines, and cybersecurity policies."
        },
        status: "published"
    },

    page_trademarks: {
        id: "baseline-page-trademarks",
        key: "page_trademarks",
        title: "Trademarks & Brand Identity",
        block_type: "json",
        content: "Institutional crest, logo guidelines, and registered trademarks.",
        structured_data: {
            title: "Institutional Trademarks & Brand Guidelines",
            statement: "The JCMC SIIT crest, logo, and institutional name are registered trademarks of the Society for Technical Training (STT), South Kerala Diocese (SKD) of the Church of South India (CSI)."
        },
        status: "published"
    },

    page_alumni: {
        id: "baseline-page-alumni",
        key: "page_alumni",
        title: "Alumni Association (Root)",
        block_type: "json",
        content: "Alumni association portal root alias.",
        structured_data: {
            title: "Alumni Association",
            notice: "Root alias pointing to the official JCMC SIIT Alumni Association network."
        },
        status: "published"
    }
};
