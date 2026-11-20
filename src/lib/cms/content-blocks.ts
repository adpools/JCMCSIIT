import "server-only";

import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

export interface PublicContentBlock {
    id: string;
    key: string;
    title: string;
    block_type: string;
    content: string;
    structured_data?: Record<string, unknown>;
    status: string;
    updated_at?: string;
}

export type BaselineContentBlock = PublicContentBlock;

import { ACADEMICS_BASELINE_BLOCKS } from "./baselines/academics-baselines";
import { ADMISSIONS_PLACEMENTS_RESEARCH_BASELINE_BLOCKS } from "./baselines/admissions-placements-research-baselines";
import { CAMPUS_FACILITIES_PORTAL_BASELINE_BLOCKS } from "./baselines/campus-facilities-portal-baselines";

export const BASELINE_CONTENT_BLOCKS: Record<string, PublicContentBlock> = {
    about_vision: {
        id: "baseline-about-vision",
        key: "about_vision",
        title: "Our Vision",
        block_type: "markdown",
        content:
            "To emerge as a center of excellence in engineering education and research, producing innovative leaders who contribute to the technological and socio-economic development of the nation.",
        status: "published",
    },
    about_mission: {
        id: "baseline-about-mission",
        key: "about_mission",
        title: "Our Mission",
        block_type: "markdown",
        content:
            "To provide quality technical education that fosters innovation, critical thinking, and ethical values, producing graduates who are globally competent engineers and responsible citizens.",
        status: "published",
    },
    about_heritage: {
        id: "baseline-about-heritage",
        key: "about_heritage",
        title: "Our Heritage",
        block_type: "markdown",
        content:
            "The institution was established in 2002 under the auspices of the Church of South India (CSI), Diocese of South Kerala, as a memorial to the late Rev. John Cox, a revered church leader and educator who dedicated his life to the upliftment of the community through knowledge.",
        status: "published",
    },
    placement_overview: {
        id: "baseline-placement-overview",
        key: "placement_overview",
        title: "Career Guidance & Placement Unit",
        block_type: "markdown",
        content:
            "Our Career Guidance and Placement Unit (CGPU) ensures every student is industry-ready, securing top-tier offers globally through rigorous training, workshops, and industry collaborations.",
        status: "published",
    },
    admission_helpline: {
        id: "baseline-admission-helpline",
        key: "admission_helpline",
        title: "Admission Helpline",
        block_type: "contact",
        content:
            "For admission enquiries and prospectus, contact our admissions office at Kannammoola, Thiruvananthapuram.",
        status: "published",
    },
    chairman_profile: {
        id: "baseline-chairman-profile",
        key: "chairman_profile",
        title: "Rev. Dr. Princeton Ben Bishop",
        block_type: "profile",
        content:
            "The institution is under the administrative control of the Society for Technical Training (STT) of South Kerala Diocese (SKD) of Church of South India (CSI). The management of the institution is vested with the Governing Body and the Executive Committee headed by the Reverend Chairman & Manager.",
        structured_data: {
            name: "Rev. Dr. Princeton Ben Bishop",
            designation_line1: "Bishop, South Kerala Diocese",
            designation_line2: "Chairman & Manager",
            quote: "",
            message:
                "The institution is under the administrative control of the Society for Technical Training (STT) of South Kerala Diocese (SKD) of Church of South India (CSI). The management of the institution is vested with the Governing Body and the Executive Committee headed by the Reverend Chairman & Manager.",
            image_url: "/images/new chair.jpeg",
        },
        status: "published",
    },
    page_about_highlights: {
        id: "baseline-page-about-highlights",
        key: "page_about_highlights",
        title: "College Highlights Structured Sections",
        block_type: "json",
        content:
            "Institutional highlights, key statistics strip, and summary banner for College Highlights.",
        structured_data: {
            eyebrow: "Why Choose JIT",
            stats: [
                { number: "2009", label: "Year Established" },
                { number: "7", label: "B.Tech Programs" },
                { number: "5", label: "Diploma Programs" },
                { number: "130+", label: "Faculty Members" },
                { number: "2054+", label: "Global Alumni" },
                { number: "NBA", label: "Accredited" },
            ],
            highlights: [
                { icon: "MapPin", text: "Situated at the heart of Thiruvananthapuram city", color: "blue" },
                { icon: "Users", text: "Dedicated team of faculty including well-experienced senior Professors", color: "violet" },
                { icon: "GraduationCap", text: "3-tier Student Advisory System and Counseling", color: "emerald" },
                { icon: "FlaskConical", text: "Well equipped state-of-the-art laboratories", color: "orange" },
                { icon: "Wifi", text: "High-speed internet browsing facility across campus", color: "cyan" },
                { icon: "Briefcase", text: "Active Career Guidance & Placement Unit", color: "blue" },
                { icon: "MessageSquare", text: "Spoken English and soft-skill development classes", color: "violet" },
                { icon: "Home", text: "Separate hostel facility for boys and girls", color: "emerald" },
                { icon: "ShieldCheck", text: "Ragging-free campus — safe and secure environment", color: "red" },
                { icon: "CheckCircle2", text: "An institution deeply caring for student discipline", color: "blue" },
                { icon: "Award", text: "NBA Accredited departments", color: "amber" },
                { icon: "Award", text: "AICTE approved & KTU affiliated institution", color: "orange" },
                { icon: "Briefcase", text: "Regular industry visits and internship opportunities", color: "violet" },
                { icon: "Lightbulb", text: "Active IEEE Student Chapter", color: "cyan" },
                { icon: "Lightbulb", text: "IEDC — Innovation and Entrepreneurship Development Cell", color: "emerald" },
                { icon: "Heart", text: "NSS unit for meaningful community service", color: "red" },
                { icon: "PartyPopper", text: "Annual technical and cultural festivals", color: "amber" },
                { icon: "UtensilsCrossed", text: "Canteen with hygienic and affordable food facilities", color: "orange" },
                { icon: "Bus", text: "Transportation facility available for students", color: "blue" },
                { icon: "Building2", text: "Conference hall for seminars, workshops and events", color: "violet" },
            ],
            banner: {
                badge: "By the Numbers",
                title: "Institution at a Glance",
                subtitle: "AICTE Approved · KTU Affiliated · NBA Accredited",
                stats: [
                    { number: "2009", label: "Year Established" },
                    { number: "7", label: "B.Tech Programs" },
                    { number: "5", label: "Diploma Programs" },
                    { number: "130+", label: "Faculty Members" },
                    { number: "2054+", label: "Global Alumni" },
                    { number: "NBA", label: "Accredited" },
                ],
            },
        },
        status: "published",
    },
    page_about: {
        id: "baseline-page-about",
        key: "page_about",
        title: "About JCMCSIIT Main Overview",
        block_type: "json",
        content: "Institutional overview, heritage, mission, vision, and core statistics for JCMCSIIT.",
        structured_data: {
            hero: {
                badge: "Institutional Heritage",
                title: "About JCMCSIIT.",
                subtitle: "John Cox Memorial CSI Institute of Technology (JCMCSIIT) is an AICTE-approved, NBA-accredited engineering institution affiliated to APJ Abdul Kalam Technological University (KTU), located in the heart of Trivandrum, Kerala.",
            },
            mission: {
                title: "Our Mission",
                text: "To provide quality technical education that fosters innovation, critical thinking, and ethical values, producing graduates who are globally competent engineers and responsible citizens.",
            },
            vision: {
                title: "Our Vision",
                text: "To emerge as a center of excellence in engineering education and research, producing innovative leaders who contribute to the technological and socio-economic development of the nation.",
            },
            stats: [
                { label: "Established", value: "2009", icon: "Calendar" },
                { label: "Faculty Members", value: "130+", icon: "Users" },
                { label: "Programs Offered", value: "7", icon: "BookOpen" },
                { label: "Campus Acres", value: "15+", icon: "Building" },
            ],
            heritage: {
                heading: "Our Heritage",
                paragraphs: [
                    "The institution was established in 2009 under the auspices of the Church of South India (CSI), Diocese of South Kerala, as a memorial to the late Rev. John Cox, a revered church leader and educator who dedicated his life to the upliftment of the community through knowledge.",
                    "Located in Kannammoola, adjacent to the Government Medical College in Thiruvananthapuram, the campus provides a vibrant academic atmosphere with modern facilities, laboratories, and a well-stocked library.",
                    "Over the past years, JCMCSIIT has grown into a respected institution known for its strong placement records, dedicated faculty, and a curriculum that blends traditional engineering fundamentals with emerging technologies like AI, Robotics, and IoT.",
                ],
            },
        },
        status: "published",
    },
    page_about_college_profile: {
        id: "baseline-page-about-college-profile",
        key: "page_about_college_profile",
        title: "College Profile & Heritage",
        block_type: "json",
        content: "Institutional background, government and university approvals, strategic location, and Rev. John Cox memorial.",
        structured_data: {
            hero: {
                badge: "College Profile",
                title: "John Cox Memorial C.S.I Institute of Technology",
                code: "JIT",
                location: "Kannammoola, Thiruvananthapuram",
            },
            carousel_images: [
                { src: "/images/aaa.png", alt: "JIT Campus Aerial View" },
                { src: "/images/about/campus-1.jpg", alt: "Main Academic Building" },
                { src: "/images/about/campus-2.jpg", alt: "Advanced Engineering Laboratories" },
            ],
            history_paragraphs: [
                "John Cox Memorial CSI Institute of Technology (JIT), Kannammoola, Thiruvananthapuram, was established in 2009 with the approval of the Government of Kerala vide G.O. (MS) No. 124/09/H.Edn dated 03.08.2009 and the All India Council for Technical Education (AICTE) vide F. No. 06/06/KER/ENGG/2009-10/020 dated 30.06.2009. The institution is affiliated with APJ Abdul Kalam Technological University (KTU), Kerala, and is approved by AICTE for conducting its academic programmes.",
                "The institution functions under the administrative control of the Society for Technical Training (STT), an educational and charitable society fully owned and managed by the South Kerala Diocese (SKD) of the Church of South India (CSI). The Society for Technical Training is registered under the Travancore-Cochin Literary, Scientific and Charitable Societies Registration Act, XII of 1955, with its registered office located at LMS Compound, Thiruvananthapuram.",
                "The management of the institution is vested in the Governing Body and the Executive Committee of the Society for Technical Training. The Executive Committee is presently headed by Rt. Rev. Dr. Prinstone Ben as Chairman, J. Mohana Kumar as Manager, T. B. Sanal Kumar as Secretary, and Rev. Akhil R. L. as Bursar. The institution is committed to providing quality technical education while upholding the values of academic excellence, integrity, service, and social responsibility.",
                "Situated at Kannammoola on the Kannammoola–Medical College Road in Thiruvananthapuram, the campus enjoys a strategic and easily accessible location. It is approximately 3 km from Pettah Railway Station, 5 km from Thiruvananthapuram Central Railway Station and KSRTC Bus Station, 4 km from the Kerala Legislative Assembly, and 2 km from Government Medical College, Thiruvananthapuram.",
                "Since its inception in 2009, John Cox Memorial CSI Institute of Technology has been dedicated to nurturing competent engineers, technologists, and professionals through quality education, experienced faculty, modern infrastructure, industry interaction, research, innovation, and holistic personality development.",
            ],
            quick_facts: [
                { icon: "MapPin", label: "Location", value: "Kannammoola, Thiruvananthapuram, Kerala" },
                { icon: "Award", label: "Affiliation", value: "APJ Abdul Kalam Technological University (KTU)" },
                { icon: "Award", label: "Approval", value: "AICTE Approved · NBA Accredited" },
                { icon: "Users", label: "Management", value: "Society for Technical Training, South Kerala Diocese (SKD), CSI" },
            ],
            john_cox: {
                name: "Rev. John Cox",
                years: "(1811 – 1875)",
                image: "/images/about/rev-john-cox.jpg",
                description: "The Rev. John Cox is a well-known social reformer who worked in the Travancore region of Kerala as a British missionary. He played a pivotal role in the social transformation of the people of Travancore, particularly in the areas of education and social reform. His legacy of service, compassion, and dedication to uplifting the underprivileged continues to inspire the ethos of this institution which proudly bears his name.",
            },
        },
        status: "published",
    },
    page_about_our_chairman: {
        id: "baseline-page-about-our-chairman",
        key: "page_about_our_chairman",
        title: "Our Chairman Profile & Message",
        block_type: "json",
        content: "Official profile and pastoral leadership message from Rt. Rev. Dr. Prinstone Ben.",
        structured_data: {
            name: "Rt. Rev. Dr. Prinstone Ben",
            designationLine1: "Chairman & Manager",
            designationLine2: "Bishop, CSI South Kerala Diocese",
            quote: "Education is the manifestation of perfection already in man. At JCMCSIIT, we shape not just engineers, but leaders of character and purpose.",
            message: "John Cox Memorial CSI Institute of Technology stands as a beacon of academic excellence and Christian values in the capital city of Kerala. Our commitment is to nurture engineers and leaders who excel in technology and uphold the highest standards of integrity and social responsibility.",
            imagePath: "/img/bishop_1.png",
        },
        status: "published",
    },
    page_about_college_chairman: {
        id: "baseline-page-about-college-chairman",
        key: "page_about_college_chairman",
        title: "Chairman Legacy Alias (Redirect)",
        block_type: "json",
        content: "Legacy route redirecting permanently to canonical /about/our-chairman.",
        structured_data: {
            title: "Chairman Profile (Legacy Route)",
            notice: "This route permanently redirects to the canonical Chairman URL: /about/our-chairman.",
            target_url: "/about/our-chairman",
        },
        status: "published",
    },
    page_about_college_principal: {
        id: "baseline-page-about-college-principal",
        key: "page_about_college_principal",
        title: "Principal Message & Leadership",
        block_type: "json",
        content: "Official message from the Principal of John Cox Memorial CSI Institute of Technology.",
        structured_data: {
            heading: "A Message from the Principal",
            greeting: "Dear Students, Faculty, Parents and Well-wishers,",
            openingQuote: "Education is not simply the pursuit of knowledge; it is the preparation of capable, ethical and compassionate individuals who can make a meaningful difference in society.",
            paragraphs: [
                "It is a privilege to be associated with John Cox Memorial CSI Institute of Technology, an institution inspired by a tradition of education, service and social responsibility. We believe that the purpose of technical education extends beyond classrooms and examinations. It is about nurturing curiosity, strengthening character, encouraging innovation and preparing young people to respond confidently to the challenges of a rapidly changing world.",
                "Our priority is to provide a supportive and stimulating learning environment in which every student is encouraged to discover their strengths, develop professional competence and pursue excellence. Through effective teaching, experiential learning, mentoring, industry interaction, research and innovation, we aim to connect academic knowledge with real-world needs.",
                "As an institution, we will continue to work towards strengthening academic quality, outcome-based education, research culture, institutional effectiveness and continuous improvement. We will encourage our students and faculty to embrace emerging technologies, interdisciplinary thinking, entrepreneurship and lifelong learning while remaining grounded in integrity, inclusiveness, discipline and respect for others.",
                "I firmly believe that an institution grows through the shared commitment of its students, faculty, staff, parents, alumni, industry partners and management. By working together, we can build a vibrant academic community that values achievement, recognises individual potential and creates opportunities for all to progress.",
                "I invite each of you to join us in this journey of learning, service and transformation. Let us work together to make JCMCSIIT a place where ideas are encouraged, talent is nurtured and future-ready professionals are shaped with knowledge, values and purpose.",
            ],
            closingWish: "Wishing all our students a rewarding, successful and inspiring academic journey.",
            principalName: "Dr. Kim J. Seelan",
            designation: "Principal",
            institutionName: "John Cox Memorial CSI Institute of Technology",
            imagePath: "/images/principal image.jpeg",
            imageAlt: "Dr. Kim J. Seelan, Principal of John Cox Memorial CSI Institute of Technology",
        },
        status: "published",
    },
    page_about_college_vice_principal: {
        id: "baseline-page-about-college-vice-principal",
        key: "page_about_college_vice_principal",
        title: "Vice Principal & Dean Academic Profile",
        block_type: "json",
        content: "Profile, responsibilities, and academic governance overview of the Vice Principal.",
        structured_data: {
            name: "Dr. Sheeba Jeba Malar J",
            designation: "Vice Principal",
            sub_designation: "Dean Academic & HoD EEE",
            institution: "John Cox Memorial CSI Institute of Technology",
            phone: "0471 2550474",
            email: "viceprincipal@jcmcsiit.ac.in",
            image_url: "/img/Leading/Dr.Sheeba.Jeba.Malar.webp",
            role_heading: "About the Role",
            role_description: "The Vice Principal, who also serves as Dean Academic, plays a pivotal role in the academic governance of the institution. This role encompasses the planning, coordination, and implementation of the academic curriculum in alignment with the guidelines of the APJ Abdul Kalam Technological University (KTU) and AICTE norms.\n\nThe Dean Academic oversees academic scheduling, examination coordination, faculty development programs, and student academic performance monitoring. The office also coordinates with all department heads to ensure quality delivery of academic programs and continuous improvement of academic standards.",
            responsibilities: [
                "Academic Planning and Curriculum Oversight",
                "Faculty Development and Performance Monitoring",
                "Coordination with KTU for Academic Compliance",
                "Examination and Evaluation Management",
                "Student Academic Advisory and Mentoring System",
                "Quality Assurance in Teaching-Learning Practices",
            ],
        },
        status: "published",
    },
    page_about_college_bursar: {
        id: "baseline-page-about-college-bursar",
        key: "page_about_college_bursar",
        title: "Bursar & Administration",
        block_type: "json",
        content: "Role, office contact, and financial administration by the Bursar.",
        structured_data: {
            name: "Rev. AKHIL RL",
            designation: "Bursar & Administration",
            institution: "John Cox Memorial CSI Institute of Technology",
            phone: "9496 981 777",
            email: "bursar@jcmcsiit.ac.in",
            image_url: "/img/Leading/Rev. AKHIL RL.jpeg",
            role_heading: "Role of the Bursar",
            role_description: "The Bursar is the chief financial and administrative officer of the institution. The Bursar oversees all financial management, fee collection, scholarship disbursement, and administrative operations of the college. Working in close coordination with the Principal and the Governing Body, the Bursar ensures that all resources are managed efficiently and transparently in accordance with regulatory norms and institutional policies.\n\nFor all fee-related queries, scholarship applications, financial clearances, and administrative matters, students and parents are encouraged to contact the Bursar's office during working hours.",
            contact_instructions: "Bursar's Office operates Monday to Friday, 9:00 AM to 4:30 PM. For emergency administrative matters, contact the front reception.",
        },
        status: "published",
    },
    page_about_college_deans_academic: {
        id: "baseline-page-about-college-deans-academic",
        key: "page_about_college_deans_academic",
        title: "Dean (Academic) Leadership & Initiatives",
        block_type: "json",
        content: "Curricular leadership, academic counseling, and faculty development under the Dean Academic.",
        structured_data: {
            dean_name: "Dr. Sheeba Jeba Malar J",
            designation: "Dean Academic",
            qualification: "M.Tech, Ph.D",
            phone: "0471 2550474",
            email: "dean.academic@jcmcsiit.ac.in",
            image_url: "/img/Leading/Dr.Sheeba.Jeba.Malar.webp",
            heading: "Academic Leadership & Vision",
            overview: "The Office of the Dean Academic steers the instructional, curricular, and pedagogical framework across all engineering and diploma disciplines at JCMC SIIT, ensuring full alignment with APJ Abdul Kalam Technological University (KTU) regulations and AICTE quality benchmarks.",
            initiatives: [
                { title: "Curricular Rigor", description: "Outcome-based education (OBE) mapped to Course Outcomes (CO) and Program Outcomes (PO)." },
                { title: "Student Advisory & Mentoring", description: "3-tier academic counseling to ensure every student achieves their fullest potential." },
                { title: "Faculty Enrichment", description: "Continuous faculty development programs, research sabbaticals, and pedagogy workshops." },
                { title: "Industry Immersion", description: "Guest lectures, sponsored capstone projects, and industry-aligned skill electives." },
            ],
        },
        status: "published",
    },
    page_about_college_vision_mission: {
        id: "baseline-page-about-college-vision-mission",
        key: "page_about_college_vision_mission",
        title: "Vision, Mission & Core Values",
        block_type: "json",
        content: "Institutional vision, tri-fold mission statements, and core institutional values.",
        structured_data: {
            badge: "About the Institution",
            title: "Vision & Mission",
            subtitle: "The guiding principles that shape every decision, programme, and pursuit of excellence at JCMCSIIT.",
            vision: "To be a Knowledge hub and Centre of Excellence in the field of Technical Education that contributes to socio-economic development of the nation and the globe through excellent teaching-learning, research and living ambience.",
            missions: [
                { id: "M1", text: "To foster young and potential generation of engineers to face the ensuing scientific, technological, managerial, ecological and societal challenges of the globe.", color: "blue", icon: "Globe" },
                { id: "M2", text: "To develop cutting edge research and environment for innovation for addressing the national and global needs.", color: "violet", icon: "FlaskConical" },
                { id: "M3", text: "To facilitate an innovative and active learning environment.", color: "emerald", icon: "Lightbulb" },
            ],
            values: [
                { title: "Academic Integrity", description: "Commitment to honesty, transparency, and ethical conduct in all scholarship and pedagogy." },
                { title: "Social Responsibility", description: "Dedicated to utilizing technical innovation for societal upliftment and environmental care." },
                { title: "Continuous Excellence", description: "Relentless pursuit of quality in infrastructure, faculty development, and student outcomes." },
            ],
        },
        status: "published",
    },
    page_about_college_governing_body: {
        id: "baseline-page-about-college-governing-body",
        key: "page_about_college_governing_body",
        title: "Governing Body Roster & Functions",
        block_type: "json",
        content: "Governing body leadership, nominated representatives, and statutory governance mandates.",
        structured_data: {
            hero: {
                badge: "Institutional Governance",
                title: "Governing Body",
                subtitle: "Apex governance authority steering institutional strategy, academic standards, and statutory compliance.",
            },
            members: [
                { sl: 1, name: "Rt. Rev. Dr. Prinstone Ben", designation: "Chairman", role: "Bishop, South Kerala Diocese · STT", badge: "Chairman", badgeColor: "amber", image: "/img/bishop_1.png" },
                { sl: 2, name: "Er. T. B Sanal Kumar", designation: "Secretary", role: "Member nominated by STT", badge: "STT Member", badgeColor: "blue" },
                { sl: 3, name: "Mr. Mohan Kumar", designation: "Manager of STT", role: "Member nominated by STT", badge: "STT Member", badgeColor: "blue" },
                { sl: 4, name: "Rev. AKHIL RL", designation: "Bursar", role: "JCMCSIIT · Member nominated by STT", badge: "STT Member", badgeColor: "blue", image: "/img/Leading/Rev. AKHIL RL.jpeg" },
                { sl: 5, name: "Dr. Sheeba Jeba Malar J", designation: "Dean Academics", role: "JCMCSIIT · Faculty Member nominated by STT", badge: "Faculty", badgeColor: "emerald", image: "/img/Leading/Dr.Sheeba.Jeba.Malar.webp" },
                { sl: 6, name: "Dr. Sanjit J", designation: "Assoc. Prof & HOD ME", role: "Faculty Member nominated by STT", badge: "Faculty", badgeColor: "emerald" },
                { sl: 7, name: "Dr. Ramesh Unnikrishnan", designation: "Nominee of AICTE", role: "AICTE Representative", badge: "AICTE", badgeColor: "violet" },
                { sl: 8, name: "Prof. T. Gnanalal", designation: "Educationalist", role: "Member nominated by RO", badge: "RO Member", badgeColor: "cyan" },
                { sl: 9, name: "Dr. Sabeena M", designation: "KTU Nominee", role: "Member Nominee of KTU", badge: "KTU", badgeColor: "indigo" },
                { sl: 10, name: "Prof. Dr. Shalij P.R", designation: "DTE", role: "Govt. of Kerala · Member nominated by State", badge: "Govt.", badgeColor: "orange" },
                { sl: 11, name: "Prof. Dr. Dorairangaswamy", designation: "Member", role: "Member nominated by STT", badge: "STT Member", badgeColor: "blue" },
                { sl: 12, name: "Prof. Dr. SasiKumaran Nair", designation: "Member", role: "Member nominated by STT", badge: "STT Member", badgeColor: "blue" },
                { sl: 13, name: "Dr. Kim J. Seelan", designation: "Principal", role: "JCMCSIIT · Member Secretary", badge: "Secretary", badgeColor: "rose", image: "/images/principal image.jpeg" },
            ],
            functions: [
                "To monitor the academic and other related activities of the college.",
                "To consider the recommendations of the Staff Selection Committee.",
                "To consider important communications and policy decisions received from University, Government, AICTE etc.",
                "To monitor students and faculty development programs.",
                "To implement the recommendations of the Management Committee.",
                "To vet the annual budget of the college.",
            ],
        },
        status: "published",
    },
    page_about_college_administrative_council: {
        id: "baseline-page-about-college-administrative-council",
        key: "page_about_college_administrative_council",
        title: "Administrative Council Directory",
        block_type: "json",
        content: "Apex administrative council members, leadership contacts, and institutional authorities.",
        structured_data: {
            hero: {
                badge: "College Administration",
                title: "Administrative Council",
                subtitle: "Apex executive body comprising College Authorities, Deans, Heads of Departments and Invitees responsible for overall institution development.",
            },
            enquiries: [
                { label: "Director", phone: "9496981555" },
                { label: "Principal", phone: "9496981666" },
                { label: "Bursar", phone: "9496981777" },
                { label: "General Office", phone: "+91 0471 2550474, 2446949" },
            ],
            members: [
                { name: "Dr. Kim J. Seelan", position: "Principal", department: "Administration" },
                { name: "Rev. AKHIL RL", position: "Bursar", department: "Finance & Administration" },
                { name: "Dr. Sheeba Jeba Malar J", position: "Vice Principal & HoD EEE", department: "Electrical & Electronics Engineering" },
                { name: "Dr. P Balachandran", position: "Dean (Research)", department: "Research & Development" },
                { name: "Mr. Vishnukumar S", position: "HoD CSE", department: "Computer Science & Engineering" },
                { name: "Mrs. L. Sreeletha", position: "HoD CE", department: "Civil Engineering" },
                { name: "Dr. Liji R F", position: "Dean Student Affairs & HoD ECE", department: "Electronics & Communication Engineering" },
                { name: "Dr. Sanjit J", position: "HoD ME", department: "Mechanical Engineering" },
            ],
        },
        status: "published",
    },
    page_about_college_college_council: {
        id: "baseline-page-about-college-college-council",
        key: "page_about_college_college_council",
        title: "College Council Roster",
        block_type: "json",
        content: "College council members coordinating internal academic and disciplinary policies.",
        structured_data: {
            hero: {
                badge: "Academic Coordination",
                title: "College Council",
                subtitle: "Constituted to coordinate daily academic progress, departmental synergy, and curricular administration.",
            },
            enquiries: [
                { label: "Director", phone: "9496981555" },
                { label: "Principal", phone: "9496981666" },
                { label: "Bursar", phone: "9496981777" },
                { label: "General Office", phone: "+91 0471 2550474, 2446949" },
            ],
            members: [
                { sl: 1, name: "Dr. Kim J. Seelan", position: "Chairman (Principal)", department: "Administration" },
                { sl: 2, name: "Rev. AKHIL RL", position: "Bursar (Special Invitee)", department: "Administration & Finance" },
                { sl: 3, name: "Dr. J Sheeba Jeba Malar", position: "Vice Principal & HoD EEE", department: "Electrical & Electronics Engineering" },
                { sl: 4, name: "Mrs. L Sreelatha", position: "HoD CE", department: "Civil Engineering" },
                { sl: 5, name: "Dr. Sanjith J", position: "HoD ME", department: "Mechanical Engineering" },
                { sl: 6, name: "Dr. Liji R.F", position: "HoD ECE", department: "Electronics & Communication Engineering" },
            ],
        },
        status: "published",
    },
    page_about_college_mandatory_disclosure: {
        id: "baseline-page-about-college-mandatory-disclosure",
        key: "page_about_college_mandatory_disclosure",
        title: "AICTE Mandatory Disclosure",
        block_type: "json",
        content: "Statutory mandatory disclosure data, approvals, seat matrix, and governance disclosures.",
        structured_data: {
            hero: {
                badge: "Regulatory Compliance",
                title: "Mandatory Disclosure",
                subtitle: "Statutory information mandated by the All India Council for Technical Education (AICTE) for public transparency and institutional accountability.",
                notice_note: "This disclosure is updated periodically as per AICTE guidelines. For the official document, download the PDF below.",
                pdf_url: "/documents/mandatory-disclosure.pdf",
            },
            sections: [
                {
                    title: "Institution Details",
                    items: [
                        { label: "Name of Institution", value: "John Cox Memorial C.S.I Institute of Technology" },
                        { label: "Institution Code", value: "JIT" },
                        { label: "Address", value: "Kannammoola, Thiruvananthapuram, Kerala – 695011" },
                        { label: "Year of Establishment", value: "2009" },
                        { label: "Type of Institution", value: "Private – Minority (Christian)" },
                    ],
                },
                {
                    title: "Approvals & Affiliations",
                    items: [
                        { label: "AICTE Approval", value: "F. No. 06/06/KER/ENGG/2009-10/020 dt. 30.6.2009" },
                        { label: "University Affiliation", value: "APJ Abdul Kalam Technological University (KTU)" },
                        { label: "Govt. of Kerala G.O.", value: "(MS) No. 124/09/H.Edn dt. 3.8.09" },
                        { label: "NBA Accreditation", value: "Accredited (ECE Department)" },
                    ],
                },
                {
                    title: "Management",
                    items: [
                        { label: "Society / Trust", value: "Society for Technical Training (STT)" },
                        { label: "Diocese", value: "South Kerala Diocese (SKD), Church of South India (CSI)" },
                        { label: "Chairman & Manager", value: "Rt. Rev. Dr. Prinstone Ben, Bishop" },
                        { label: "Registered Under", value: "Charitable Societies Registration Act XII of 1955" },
                        { label: "Registered Office", value: "LMS Compound, Thiruvananthapuram" },
                    ],
                },
                {
                    title: "Contact & Communication",
                    items: [
                        { label: "Director", value: "9496981555" },
                        { label: "Principal", value: "9496981666" },
                        { label: "Bursar", value: "9496981777" },
                        { label: "Office Phone", value: "+91 0471 2550474 / 2446949" },
                    ],
                },
            ],
            programs: [
                { name: "Artificial Intelligence & Machine Learning", code: "AI&ML", intake: 30 },
                { name: "Biomedical & Robotic Engineering", code: "BME", intake: 30 },
                { name: "Computer Science & Engineering", code: "CSE", intake: 60 },
                { name: "Electronics & Communication Engineering", code: "ECE", intake: 30 },
                { name: "Electrical & Electronics Engineering", code: "EEE", intake: 30 },
                { name: "Mechanical Engineering", code: "ME", intake: 30 },
                { name: "Civil Engineering", code: "CE", intake: 60 },
            ],
        },
        status: "published",
    },
    page_about_college_service_rules: {
        id: "baseline-page-about-college-service-rules",
        key: "page_about_college_service_rules",
        title: "Service Rules & Conduct Code",
        block_type: "json",
        content: "Institutional policies, faculty employment conditions, leave rules, and code of conduct.",
        structured_data: {
            hero: {
                badge: "Institutional Policy",
                title: "Service Rules & Conduct Code",
                subtitle: "Governing service conditions, faculty and staff duties, leave policies, and code of professional ethics at JCMC SIIT.",
                pdf_url: "/documents/service-rules.pdf",
                pdf_title: "Download Official Service Rules Handbook (PDF)",
            },
            policies: [
                { code: "SR-01", title: "Recruitment & Promotion", summary: "Transparent merit-based appointment adhering to AICTE and KTU faculty qualifications and designation norms." },
                { code: "SR-02", title: "Faculty Code of Ethics", summary: "Commitment to academic integrity, impartial student assessment, and continuous pedagogical enrichment." },
                { code: "SR-03", title: "Leave & Sabbatical Rules", summary: "Provisions for casual, earned, medical leaves, and research sabbaticals for doctoral pursuits." },
                { code: "SR-04", title: "Staff Welfare & Grievance Redressal", summary: "Institutional grievance committee mechanism ensuring fair and timely resolution of staff representations." },
            ],
        },
        status: "published",
    },
    page_about_accreditation: {
        id: "baseline-page-about-accreditation",
        key: "page_about_accreditation",
        title: "Accreditations & Recognitions",
        block_type: "json",
        content: "Accreditations, AICTE approvals, KTU affiliations, and quality certifications.",
        structured_data: {
            hero: {
                badge: "Quality Benchmarks",
                title: "Accreditations & Recognitions",
                subtitle: "Validating academic rigor, pedagogical outcomes, and institutional infrastructure against national quality benchmarks.",
            },
            accreditations: [
                {
                    body: "NBA",
                    title: "National Board of Accreditation",
                    status: "Accredited",
                    validThru: "Current Cycle",
                    badgeColor: "emerald",
                    certificateUrl: "/documents/nba-certificate.pdf",
                    description: "Outcome-based accreditation recognizing excellence in curriculum delivery, laboratory infrastructure, and graduate employability.",
                },
                {
                    body: "AICTE",
                    title: "All India Council for Technical Education",
                    status: "Approved",
                    validThru: "Annual Extension of Approval (EoA)",
                    badgeColor: "blue",
                    certificateUrl: "/documents/aicte-approval.pdf",
                    description: "Statutory central approval under the Ministry of Education for conducting B.Tech and Diploma engineering disciplines.",
                },
                {
                    body: "KTU",
                    title: "APJ Abdul Kalam Technological University",
                    status: "Affiliated",
                    validThru: "Continuous Affiliation",
                    badgeColor: "indigo",
                    certificateUrl: "/documents/ktu-affiliation.pdf",
                    description: "State technological university affiliation governing examinations, credit systems, and degree conferrals.",
                },
                {
                    body: "Govt. of Kerala",
                    title: "Higher Education Department",
                    status: "Recognized",
                    validThru: "G.O. (MS) No. 124/09/H.Edn",
                    badgeColor: "amber",
                    description: "Sanctioned minority engineering institution status by the Government of Kerala.",
                },
            ],
        },
        status: "published",
    },
    page_about_iqac: {
        id: "baseline-page-about-iqac",
        key: "page_about_iqac",
        title: "Internal Quality Assurance Cell (IQAC)",
        block_type: "json",
        content: "IQAC committee members, quality benchmarks, and continuous improvement objectives.",
        structured_data: {
            hero: {
                badge: "Quality Assurance",
                title: "Internal Quality Assurance Cell (IQAC)",
                subtitle: "Committed to continuous improvement in the entire operations of the institution, ensuring that quality becomes the defining element of our education system.",
            },
            members: [
                { role: "Chairperson", name: "Dr. Kim J. Seelan", title: "Principal" },
                { role: "Coordinator", name: "Mrs. L. Sreeletha", title: "HoD CE" },
                { role: "Teacher Representative", name: "Mr. Vishnukumar S", title: "HoD CSE" },
                { role: "Teacher Representative", name: "Dr. Sheeba Jeba Malar J", title: "Vice Principal & HoD EEE" },
                { role: "Teacher Representative", name: "Dr. Sanjit J", title: "HoD ME" },
                { role: "Teacher Representative", name: "Dr. Liji R F", title: "HoD ECE" },
                { role: "Member, Management", name: "Rev. Akhil R L", title: "Bursar" },
                { role: "Nominee from Local Society", name: "Ms. Sherly Mathew", title: "Community Leader" },
                { role: "Nominee from Students", name: "Bibin ML", title: "Student Representative" },
                { role: "Nominee from Alumni", name: "Ms. Vinitha Raj Poika", title: "Alumni Representative" },
                { role: "Nominee from Industry", name: "Deepu K. Krishnan", title: "Scientist, C-DAC" },
                { role: "Nominee from Professional Body", name: "Er. SaratKumar K, MIE", title: "Institution of Engineers (India)" },
            ],
            functions: [
                "Development and application of quality benchmarks and parameters for academic and administrative activities.",
                "Facilitating the creation of a learner-centric environment conducive to quality education and faculty maturation.",
                "Arrangement for feedback response from students, parents and other stakeholders on quality-related institutional processes.",
                "Organization of inter and intra institutional workshops, seminars on quality related themes and promotion of quality circles.",
                "Documentation of the various programmes and activities leading to quality improvement.",
            ],
        },
        status: "published",
    },
    page_about_anti_ragging: {
        id: "baseline-page-about-anti-ragging",
        key: "page_about_anti_ragging",
        title: "Anti-Ragging Cell & Committee",
        block_type: "json",
        content: "Zero tolerance anti-ragging policies, emergency helplines, squad roster, and UGC guidelines.",
        structured_data: {
            hero: {
                badge: "Zero Tolerance",
                title: "Anti-Ragging Cell",
                subtitle: "JCMCSIIT enforces a strict zero-tolerance policy against ragging of any kind. The safety, well-being, and dignity of every student is our sacred priority.",
            },
            helpline: {
                national_helpline: "1800-180-5522",
                internal_helpline: "+91 94969 81555",
                internal_email: "principal@jcmcsiit.ac.in",
                pdf_url: "/general/Anti-Ragging-Committee.pdf",
            },
            statutory_warning: "As per the UGC Regulations on Curbing the Menace of Ragging in Higher Educational Institutions (2009), ragging constitutes any disorderly conduct, whether by words spoken or written, or by an act which causes annoyance, hardship, or psychological harm to a student. Any form of ragging is a criminal offence punishable by law, including immediate suspension, expulsion, and police prosecution.",
            squad_members: [
                { name: "Dr. Kim J. Seelan", role: "Chairman (Principal)", contact: "9496981666" },
                { name: "Rev. Akhil R L", role: "Management Representative (Bursar)", contact: "9496981777" },
                { name: "Dr. Liji R F", role: "Dean Students Affairs", contact: "9447471234" },
                { name: "Local Circle Inspector of Police", role: "Police Representative", contact: "0471 2550100" },
            ],
        },
        status: "published",
    },
    page_about_history: {
        id: "baseline-page-about-history",
        key: "page_about_history",
        title: "History & Institutional Heritage",
        block_type: "json",
        content: "Foundational narrative, historic timeline milestones, and memorial heritage.",
        structured_data: {
            hero: {
                badge: "Our Foundations",
                title: "History & Milestones",
                subtitle: "From a visionary memorial in 2009 to a renowned center of technological education in Kerala's capital.",
            },
            narrative: [
                "John Cox Memorial CSI Institute of Technology was founded in 2009 under the Society for Technical Training (STT) of the South Kerala Diocese, Church of South India (CSI). The institution was consecrated as a lasting tribute to the revered 19th-century missionary Rev. John Cox, whose educational pioneering transformed society across Travancore.",
                "Conceived to empower young minds with world-class technical education rooted in Christian values of compassion, integrity, and discipline, the college has continually expanded its academic horizons, infrastructure, and industry partnerships.",
            ],
            milestones: [
                { year: "2009", title: "Institutional Foundation", description: "Established at Kannammoola, Trivandrum with AICTE approval and Govt. of Kerala sanction." },
                { year: "2015", title: "KTU Affiliation", description: "Successfully transitioned affiliation to APJ Abdul Kalam Technological University." },
                { year: "2019", title: "Decade of Innovation", description: "Celebrated 10 years of engineering leadership, commissioning advanced robotics and IoT facilities." },
                { year: "2023", title: "NBA Accreditation", description: "Earned prestigious NBA accreditation recognizing outcome-based academic excellence." },
                { year: "2026", title: "Next-Gen Programs", description: "Expanded cutting-edge curricula in Artificial Intelligence & Machine Learning and Biomedical Robotics." },
            ],
        },
        status: "published",
    },
    page_about_campus_overview_aerial_view: {
        id: "baseline-page-about-campus-overview-aerial-view",
        key: "page_about_campus_overview_aerial_view",
        title: "Campus Aerial View & Master Plan",
        block_type: "json",
        content: "Panoramic campus aerial photo, campus zone breakdown, and infrastructural layout.",
        structured_data: {
            hero: {
                badge: "Campus Geography",
                title: "Campus Aerial View & Master Plan",
                subtitle: "A modern 15-acre academic haven situated in the scenic heart of Thiruvananthapuram.",
            },
            aerial_image: {
                url: "/images/aaa.png",
                alt: "JCMC SIIT Aerial Campus View",
                caption: "Panoramic aerial view of the main academic blocks, seminar halls, and laboratory wings at Kannammoola.",
            },
            zones: [
                { title: "Academic & Administrative Block", description: "Four-story central complex housing smart classrooms, executive boardrooms, and faculty chambers." },
                { title: "Advanced Computing & Labs", description: "State-of-the-art computational centers, AI labs, and high-performance engineering workshops." },
                { title: "Central Library & Digital Commons", description: "Two-level knowledge repository with IEEE digital subscriptions and collaborative study lounges." },
                { title: "Sports & Amenities Pavilion", description: "Dedicated spaces for badminton, table tennis, athletic grounds, and student cafeteria." },
            ],
        },
        status: "published",
    },
    page_about_campus_overview_location: {
        id: "baseline-page-about-campus-overview-location",
        key: "page_about_campus_overview_location",
        title: "Campus Location & Strategic Connectivity",
        block_type: "json",
        content: "Campus address, transit hub distances, and key modern facilities overview.",
        structured_data: {
            hero: {
                badge: "Strategic Location",
                title: "Engineering the Intelligence of Tomorrow",
                subtitle: "John Cox Memorial CSI Institute of Technology (JIT) is situated at Kannammoola, Thiruvananthapuram, in a serene and academically enriching environment.",
            },
            landmarks: [
                { icon: "Train", label: "Pettah Railway Station", distance: "3 km", dir: "South-West" },
                { icon: "Train", label: "Thiruvananthapuram Central Stn", distance: "5 km", dir: "South" },
                { icon: "Bus", label: "KSRTC Central Bus Station", distance: "5 km", dir: "South" },
                { icon: "Car", label: "Kerala Legislative Assembly", distance: "4 km", dir: "South" },
                { icon: "Car", label: "Thiruvananthapuram Medical College", distance: "2 km", dir: "Adjacent" },
                { icon: "Car", label: "Technopark Phase I", distance: "8 km", dir: "West" },
            ],
            features: [
                { icon: "Building2", title: "Modern Infrastructure", color: "blue", desc: "Thoughtfully designed with spacious and ICT-enabled classrooms, well-equipped laboratories, advanced computer centres, smart classrooms, workshops, seminar halls, departmental facilities, and a well-stocked central library with digital learning resources." },
                { icon: "Lightbulb", title: "Innovation & Entrepreneurship", color: "amber", desc: "Committed to innovation, JIT houses an Innovation Lab, an Institution's Innovation Council (IIC), an active IEDC supported by the Kerala Startup Mission, and an Incubation Centre." },
                { icon: "Users", title: "Student Community", color: "emerald", desc: "A vibrant multi-disciplinary student community engaging in technical hackathons, cultural festivals, sports meets, and national competitions." },
                { icon: "ShieldCheck", title: "Safe & Disciplined Campus", color: "violet", desc: "Round-the-clock security, CCTV surveillance, zero-tolerance anti-ragging measures, and dedicated faculty mentor support." },
            ],
        },
        status: "published",
    },
    page_about_campus_overview_route_map: {
        id: "baseline-page-about-campus-overview-route-map",
        key: "page_about_campus_overview_route_map",
        title: "Route Map & How to Reach",
        block_type: "json",
        content: "Step-by-step transit directions via rail, road, and air, plus Google Map navigation.",
        structured_data: {
            hero: {
                badge: "Connectivity & Navigation",
                title: "Route Map & How to Reach",
                subtitle: "Conveniently accessible from all major rail, road, and air transit hubs in Thiruvananthapuram.",
            },
            routes: [
                {
                    mode: "By Train",
                    icon: "Train",
                    color: "blue",
                    steps: [
                        "Arrive at Thiruvananthapuram Central (TVC) or Pettah Railway Station.",
                        "From Central Station — take an auto-rickshaw or taxi (~5 km, 15–20 min).",
                        "From Pettah Station — take an auto-rickshaw (~3 km, 10 min).",
                        "Ask for 'JIT College, Kannammoola Medical College Road'.",
                    ],
                },
                {
                    mode: "By Bus",
                    icon: "Bus",
                    color: "emerald",
                    steps: [
                        "Board any KSRTC bus toward Kannammoola or Medical College from Central Bus Station (Thampanoor).",
                        "Alight at the Kannammoola Bus Stop.",
                        "The college is a 2-minute walk from the stop along Medical College Road.",
                        "City buses 7E, 2C, and 28 pass directly near the campus gate.",
                    ],
                },
                {
                    mode: "By Car / Cab",
                    icon: "Car",
                    color: "violet",
                    steps: [
                        "From Thiruvananthapuram City Centre — take MC Road toward Medical College.",
                        "Continue along Kannammoola – Medical College Road.",
                        "The main gate of JCMCSIIT will be visible on your right.",
                        "Designated visitor parking is available inside the campus premises.",
                    ],
                },
                {
                    mode: "By Air",
                    icon: "Plane",
                    color: "amber",
                    steps: [
                        "Arrive at Trivandrum International Airport (TRV).",
                        "The campus is located approximately 6 km from Domestic Terminal T1 and 9 km from International Terminal T2.",
                        "Prepaid taxis and app cabs are available directly from the airport terminal.",
                    ],
                },
            ],
            google_maps_url: "https://maps.google.com/?q=John+Cox+Memorial+CSI+Institute+of+Technology+Kannammoola",
        },
        status: "published",
    },
    page_about_campus_overview_housing: {
        id: "baseline-page-about-campus-overview-housing",
        key: "page_about_campus_overview_housing",
        title: "Residential Facilities & Student Hostels",
        block_type: "json",
        content: "Hostel facilities, amenities, room capacity, warden contacts, and code of conduct.",
        structured_data: {
            hero: {
                badge: "Residential Life",
                title: "Campus Housing & Hostels",
                subtitle: "Safe, comfortable, and nurturing residential accommodation fostering lifelong friendships and focused academic study.",
            },
            hostels: [
                {
                    name: "Men's Residential Hostel",
                    type: "Boys Hostel",
                    capacity: "120 Students",
                    wardenName: "Faculty Resident Warden",
                    contactPhone: "+91 0471 2550474",
                    amenities: ["Wi-Fi Enabled Rooms", "Hygienic Mess with Balanced Diet", "24/7 Security & CCTV", "Reading Room & Indoor Games"],
                    image_url: "/campus/cl_student_life_1779730901783.png",
                },
                {
                    name: "Women's Residential Hostel",
                    type: "Girls Hostel",
                    capacity: "150 Students",
                    wardenName: "Senior Resident Matron",
                    contactPhone: "+91 0471 2550474",
                    amenities: ["Secure Gated Perimeter", "High-speed Internet Access", "Nutritious Vegetarian & Non-Veg Dining", "Dedicated Study Hall & Sick Bay"],
                    image_url: "/campus/cl_sports_1779730932385.png",
                },
            ],
            guidelines: [
                "Hostel allotment is conducted on merit and distance criteria at the time of admission.",
                "Strict adherence to study hours, curfew timings, and campus code of discipline is mandatory.",
                "Ragging is strictly forbidden with zero tolerance enforcement.",
            ],
        },
        status: "published",
    },
    page_about_campus_overview_clubs: {
        id: "baseline-page-about-campus-overview-clubs",
        key: "page_about_campus_overview_clubs",
        title: "Campus Clubs & Professional Societies",
        block_type: "json",
        content: "Student societies, IEEE chapter, IEDC, NSS, and cultural forums.",
        structured_data: {
            hero: {
                badge: "Student Societies",
                title: "Clubs & Professional Chapters",
                subtitle: "Nurturing technical acumen, creative expression, leadership, and social service beyond the classroom.",
            },
            clubs: [
                {
                    name: "IEEE Student Branch",
                    category: "Technical & Professional",
                    facultyCoordinator: "HoD ECE",
                    description: "World's largest technical professional organization offering international conferences, paper presentations, and tech workshops.",
                    image_url: "/campus/cl_clubs_1779730917017.png",
                },
                {
                    name: "IEDC & Innovation Cell",
                    category: "Entrepreneurship",
                    facultyCoordinator: "Nodal Officer, IEDC",
                    description: "Supported by Kerala Startup Mission (KSUM), nurturing ideation, patent filing, prototyping, and venture incubation.",
                    image_url: "/campus/featured_research.png",
                },
                {
                    name: "National Service Scheme (NSS)",
                    category: "Community Service",
                    facultyCoordinator: "NSS Program Officer",
                    description: "Instilling social commitment through blood donation camps, environmental drives, literacy campaigns, and disaster relief.",
                    image_url: "/campus/cl_student_life_1779730901783.png",
                },
                {
                    name: "Arts & Cultural Society",
                    category: "Creative Arts",
                    facultyCoordinator: "Cultural Committee Convener",
                    description: "Organizing the annual cultural extravaganza, music bands, theater festivals, and creative writing circles.",
                    image_url: "/images/about/campus-2.jpg",
                },
            ],
        },
        status: "published",
    },
    page_about_campus_overview_tour: {
        id: "baseline-page-about-campus-overview-tour",
        key: "page_about_campus_overview_tour",
        title: "Campus Virtual Tour",
        block_type: "json",
        content: "Video tour link, tour stop guide, and virtual campus walkthrough.",
        structured_data: {
            hero: {
                badge: "Interactive Exploration",
                title: "Campus Virtual Tour",
                subtitle: "Experience the vibrant spaces, academic laboratories, and historic campus architecture of JCMC SIIT from anywhere in the world.",
            },
            video_embed_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            stops: [
                { stopNumber: 1, name: "Main Entrance & Admin Wing", description: "Welcoming entrance plaza and administrative headquarters at Kannammoola Road.", photoUrl: "/images/aaa.png" },
                { stopNumber: 2, name: "High-Performance Computing Center", description: "Fully networked computing facilities running cutting-edge AI and software platforms.", photoUrl: "/campus/featured_research.png" },
                { stopNumber: 3, name: "Central Library & Archives", description: "Spacious multi-floor repository with over 20,000 volumes and digital journals.", photoUrl: "/images/about/campus-1.jpg" },
                { stopNumber: 4, name: "Innovation & Incubation Hub", description: "Makerspace, 3D printers, and startup incubation cabins.", photoUrl: "/campus/cl_clubs_1779730917017.png" },
            ],
        },
        status: "published",
    },
    page_about_campus_overview_visit: {
        id: "baseline-page-about-campus-overview-visit",
        key: "page_about_campus_overview_visit",
        title: "Plan Your Campus Visit",
        block_type: "json",
        content: "Visiting hours, guided tour bookings, visitor parking, and reception instructions.",
        structured_data: {
            hero: {
                badge: "Plan Your Visit",
                title: "Campus Visit & Experience",
                subtitle: "We welcome prospective students, parents, alumni, and educational delegates to experience our vibrant community firsthand.",
            },
            visiting_hours: "Monday through Saturday, 9:30 AM to 4:00 PM (excluding public holidays).",
            booking_contact: {
                phone: "+91 0471 2550474 / 2446949",
                email: "admissions@jcmcsiit.ac.in",
                office: "Admissions Reception, Ground Floor, Admin Block",
            },
            visitor_guidelines: [
                "Please register at the security reception at the main entrance gate with valid photo identification.",
                "Guided student-led tours depart daily at 10:30 AM and 2:30 PM during the admissions season.",
                "Visitor parking is available inside the campus premises adjacent to the administrative pavilion.",
            ],
        },
        status: "published",
    },
    page_about_emergency: {
        id: "baseline-page-about-emergency",
        key: "page_about_emergency",
        title: "Emergency Contacts & Campus Safety Directory",
        block_type: "json",
        content: "Medical, police, fire, security, and internal emergency helplines.",
        structured_data: {
            hero: {
                badge: "Campus Safety",
                title: "Emergency Contacts & Support",
                subtitle: "Immediate contact numbers, medical protocols, and security helplines for campus safety and assistance.",
            },
            contacts: [
                { category: "Campus Security Desk", department: "Main Security Gate", contactPerson: "Chief Security Officer", phone: "0471 2550474", alternatePhone: "+91 94969 81555", location: "Main Campus Gate" },
                { category: "Medical Emergency", department: "Campus First Aid / Medical College", contactPerson: "Resident Medical Attendant", phone: "0471 2528300", alternatePhone: "108", location: "Medical Room (adjacent to Govt. Medical College)" },
                { category: "Anti-Ragging Helpline", department: "Anti-Ragging Squad", contactPerson: "Principal / Committee Convener", phone: "1800-180-5522", alternatePhone: "+91 94969 81666", location: "Principal's Office" },
                { category: "Police Assistance", department: "Medical College Police Station", contactPerson: "Circle Inspector of Police", phone: "0471 2550100", alternatePhone: "112", location: "Medical College PS, Trivandrum" },
                { category: "Fire & Rescue Services", department: "Kerala Fire & Rescue", contactPerson: "Chackai Fire Station", phone: "0471 2501010", alternatePhone: "101", location: "Chackai, Trivandrum" },
            ],
            protocols: [
                "In case of medical emergencies, the patient will receive immediate first aid and be escorted to the adjacent Govt. Medical College (2 minutes).",
                "Campus emergency assembly areas are designated at the main open courtyard and sports ground.",
            ],
        },
        status: "published",
    },
    page_about_careers: {
        id: "baseline-page-about-careers",
        key: "page_about_careers",
        title: "Careers & Working at JCMC SIIT",
        block_type: "json",
        content: "Institutional work culture, faculty perks, research support, and application instructions.",
        structured_data: {
            hero: {
                badge: "Join Our Team",
                title: "Careers at JCMC SIIT",
                subtitle: "Shape the next generation of engineers, researchers, and global problem solvers in an inspiring collegiate community.",
            },
            perks: [
                { title: "Academic Freedom", description: "Encouraging innovative teaching methodologies, research publications, and sponsored lab establishment." },
                { title: "Research Incentives", description: "Financial grants, patent filing support, and sabbatical opportunities for doctoral research." },
                { title: "Collaborative Culture", description: "An inclusive, supportive, and intellectually stimulating academic workplace." },
                { title: "Prime Capital Location", description: "Centrally located in Thiruvananthapuram with unmatched transit and urban connectivity." },
            ],
            how_to_apply: "Interested candidates may submit their comprehensive CV along with copies of academic credentials to career@jcmcsiit.ac.in or apply through open faculty vacancy calls.",
            contact_email: "career@jcmcsiit.ac.in",
        },
        status: "published",
    },
    page_about_faculty_positions: {
        id: "baseline-page-about-faculty-positions",
        key: "page_about_faculty_positions",
        title: "Open Faculty Positions",
        block_type: "json",
        content: "Active academic job vacancies, qualifications, and application deadlines.",
        structured_data: {
            hero: {
                badge: "Faculty Recruitment",
                title: "Open Faculty Positions",
                subtitle: "We invite applications from passionate educators and distinguished researchers across key engineering disciplines.",
            },
            vacancies: [
                {
                    department: "Computer Science & Engineering (CSE / AI & ML)",
                    position: "Assistant Professor / Associate Professor",
                    qualification: "M.Tech / Ph.D in CSE or related domains with first class throughout.",
                    experience: "Prior teaching or industry research experience preferred.",
                    deadline: "Rolling Admissions 2026",
                    applyLink: "mailto:career@jcmcsiit.ac.in?subject=Application%20for%20Faculty%20in%20CSE",
                },
                {
                    department: "Biomedical & Robotic Engineering",
                    position: "Assistant Professor",
                    qualification: "M.Tech in Biomedical / Robotics / Mechatronics / Electronics.",
                    experience: "Hands-on experience in sensor systems, robotics labs, or medical instrumentation.",
                    deadline: "Rolling Admissions 2026",
                    applyLink: "mailto:career@jcmcsiit.ac.in?subject=Application%20for%20Faculty%20in%20Biomedical",
                },
                {
                    department: "Electronics & Communication Engineering (ECE)",
                    position: "Assistant Professor",
                    qualification: "M.Tech / Ph.D in VLSI / Embedded Systems / Communication.",
                    experience: "AICTE prescribed eligibility norms.",
                    deadline: "Rolling Admissions 2026",
                    applyLink: "mailto:career@jcmcsiit.ac.in?subject=Application%20for%20Faculty%20in%20ECE",
                },
            ],
            submission_note: "Please mention the department and position in the subject line of your email to career@jcmcsiit.ac.in.",
        },
        status: "published",
    },
    home_campus_life: {
        id: "baseline-home-campus-life",
        key: "home_campus_life",
        title: "Homepage Campus Life Showcase",
        block_type: "json",
        content:
            "Building a vibrant community of creative and accomplished people from around the world",
        structured_data: {
            heading: "Campus Life",
            subtitle:
                "Building a vibrant community of creative and accomplished people from around the world",
            cards: [
                {
                    id: 1,
                    title: "Student Life",
                    description:
                        "A residential campus with diverse housing, exceptional dining, and over 600 student organizations",
                    linkText: "Student Affairs",
                    linkHref: "/campus-life",
                    image: "/campus/cl_student_life_1779730901783.png",
                },
                {
                    id: 2,
                    title: "Constructive Dialogue",
                    description:
                        "Uplifting academic freedom and free speech; curiosity and critical inquiry; open, inclusive exchange of ideas",
                    linkText: "Campus Forums",
                    linkHref: "/campus-life",
                    image: "/campus/cl_clubs_1779730917017.png",
                },
                {
                    id: 3,
                    title: "Recreation & Wellness",
                    description:
                        "State-of-the-art facilities and fitness programs to encourage movement and play",
                    linkText: "Recreation & Wellness",
                    linkHref: "/campus-life",
                    image: "/campus/cl_sports_1779730932385.png",
                },
            ],
        },
        status: "published",
    },
    home_research_highlights: {
        id: "baseline-home-research-highlights",
        key: "home_research_highlights",
        title: "Homepage Research & Innovation Showcase",
        block_type: "json",
        content:
            "Pioneering the next era of computation with cutting-edge labs and industry collaborations.",
        structured_data: {
            badge: "Innovation Labs",
            title: "Pioneering the next era of computation.",
            subtitle:
                "Our newly established Quantum Computing and AI research centers are pushing the boundaries of what is possible, collaborating directly with global tech giants.",
            linkText: "Discover our research initiatives",
            linkHref: "/research",
            image: "/campus/featured_research.png",
        },
        status: "published",
    },
    home_placement_dashboard: {
        id: "baseline-home-placement-dashboard",
        key: "home_placement_dashboard",
        title: "Homepage Placement Statistics & Highlights",
        block_type: "json",
        content:
            "Industry-aligned training and top-tier global placement records.",
        structured_data: {
            heading: "A launchpad for brilliant careers.",
            description:
                "Our Career Guidance & Placement Unit (CGPU) works round the clock to prepare graduates for leadership roles in world-class organizations.",
            stats: [
                { label: "Placement Rate", value: "98.5%", icon: "TrendingUp" },
                { label: "Highest Package", value: "45 LPA", icon: "Award" },
                { label: "Top Recruiters", value: "50+", icon: "Building2" },
                { label: "Alumni Network", value: "2054+", icon: "Users" },
            ],
            brochureUrl: "/PDF/Schedule%20of%20B.Tech%20Admission.pdf",
        },
        status: "published",
    },
    page_home: {
        id: "baseline-page-home",
        key: "page_home",
        title: "Homepage Master Configuration",
        block_type: "json",
        content:
            "Master configuration for JCMC SIIT Homepage sections, ordering, and visibility.",
        structured_data: {
            floating_buttons: {
                enabled: true,
                buttons: [
                    { id: "gallery", label: "Photo Gallery", href: "/gallery", isNew: false },
                    { id: "payment", label: "Online Payment", href: "/onlinepayment", isNew: false },
                    { id: "admission", label: "Admission 2026", href: "https://forms.gle/NjqqxdBqvoa9Q7WU9", isNew: true },
                    { id: "alumni", label: "Alumni Meet 2K26", href: "https://docs.google.com/forms/d/1bttuO4P62IULd_Rlg7MDceSyQnxWBZcub9Rx6N9Zd8c/viewform", isNew: true, subtext: "May 1st, 9:30 AM" },
                    { id: "admission-schedule", label: "B.Tech Admission Schedule", href: "/PDF/Schedule%20of%20B.Tech%20Admission.pdf", isNew: true },
                ],
            },
            hero: {
                heading: "Forging the Future.",
                subheading: "John Cox Memorial CSI Institute of Technology. A premium academic ecosystem engineered for global innovators, researchers, and technical leaders.",
                cta_primary_label: "Apply Now",
                cta_primary_href: "https://forms.gle/NjqqxdBqvoa9Q7WU9",
                cta_secondary_label: "Explore Programs",
                cta_secondary_href: "/academics/departments",
                background_image_url: "/images/aaa.png",
                background_image_alt: "JCMCSIIT Campus Aerial View",
            },
            btech: {
                badge: "Intelligence Engine",
                heading: "B.Tech Programs.",
                subheading: "Explore our B.Tech engineering disciplines or use our intelligence engine to find your perfect match.",
                search_placeholder: "e.g. I want to build medical robots or design AI systems...",
            },
            diploma: {
                heading: "Diploma Programs",
                subheading: "SBTE-approved diploma courses designed to build practical engineering skills, innovation, and career readiness.",
            },
            featured_banner: {
                badge: "Global Excellence",
                heading: "Engineer the extraordinary.",
                description: "Join a community of visionaries, builders, and leaders. Admissions for the 2026 academic year are now open.",
                cta_text: "Start Your Application",
                cta_link: "https://forms.gle/NjqqxdBqvoa9Q7WU9",
                secondary_cta_text: "Watch Profile Video",
                secondary_cta_link: "/about/campus-overview/tour",
                image_1: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
                image_2: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
                image_3: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
            },
            principal_message: {
                heading: "A Message from Our Principal",
                opening_quote: "Education is not merely the acquisition of knowledge; it is the courage to question, the discipline to innovate, and the commitment to serve humanity with integrity.",
                paragraph: "Welcome to John Cox Memorial CSI Institute of Technology, Thiruvananthapuram. Since our inception, our mission has been clear: to cultivate exceptional engineers grounded in rigorous scientific fundamentals and inspired by an unwavering ethical compass.",
                principal_name: "Dr. Kim J. Seelan",
                designation: "Principal, JCMC SIIT",
                institution_name: "John Cox Memorial C.S.I Institute of Technology",
                image_url: "/images/principal image.jpeg",
                image_alt: "Dr. Kim J. Seelan, Principal",
            },
            placement_dashboard: {
                heading: "Launch Your Career at Global Tech Giants.",
                description: "Our dedicated Career Guidance and Placement Unit (CGPU) ensures you are industry-ready, providing exclusive access to top-tier recruiters and cutting-edge startups.",
                averagePackage: "8.5",
                offersMade: "450+",
                posterImage: "/images/Placements/palcements.jpeg",
                stats: [
                    { label: "Placement Rate", value: "98.5%", icon: "TrendingUp" },
                    { label: "Highest Package", value: "45 LPA", icon: "Award" },
                    { label: "Top Recruiters", value: "50+", icon: "Building2" },
                    { label: "Alumni Network", value: "2054+", icon: "Users" },
                ],
            },
            campus_life: {
                heading: "Campus Life",
                subheading: "Building a vibrant community of creative and accomplished people from around the world",
                items: [
                    {
                        id: 1,
                        title: "Student Life",
                        description: "A residential campus with diverse housing, exceptional dining, and over 600 student organizations",
                        linkText: "Student Affairs",
                        linkHref: "/campus-life",
                        image: "/campus/cl_student_life_1779730901783.png",
                    },
                    {
                        id: 2,
                        title: "Constructive Dialogue",
                        description: "Uplifting academic freedom and free speech; curiosity and critical inquiry; open, inclusive exchange of ideas",
                        linkText: "Campus Forums",
                        linkHref: "/campus-life",
                        image: "/campus/cl_clubs_1779730917017.png",
                    },
                    {
                        id: 3,
                        title: "Recreation & Wellness",
                        description: "State-of-the-art facilities and fitness programs to encourage movement and play",
                        linkText: "Recreation & Wellness",
                        linkHref: "/campus-life",
                        image: "/campus/cl_sports_1779730932385.png",
                    },
                ],
            },
            news_section: {
                heading: "News & Stories",
                subheading: "Discover our latest accomplishments, breakthroughs, and campus stories",
            },
            events_section: {
                heading: "Upcoming Events",
                subheading: "Join our vibrant academic and cultural gatherings",
            },
            research_highlights: {
                badge: "Innovation Labs",
                title: "Pioneering the next era of computation.",
                subtitle: "Our newly established Quantum Computing and AI research centers are pushing the boundaries of what is possible, collaborating directly with global tech giants.",
                linkText: "Discover our research initiatives",
                linkHref: "/research",
                image: "/campus/featured_research.png",
            },
            featured_legacy: {
                heading: "A legacy of excellence, a network that spans the globe.",
                description: "JCMCSIIT alumni are leading Fortune 500 companies, pioneering groundbreaking research, and shaping the future of technology worldwide.",
                cta_text: "Join the Alumni Network",
                cta_link: "/campus-life/alumni",
                image_url: "/images/about/campus-1.jpg",
            },
            scholarships: {
                badge: "Financial Aid",
                title: "Scholarships & Assistance.",
                description: "At JCMC SIIT, we believe that financial constraints should never be a barrier to quality education. We offer comprehensive scholarship programs and financial aid to support our students in achieving their academic goals.",
                cta_text: "View All Scholarships",
                cta_link: "/admissions/fees-scholarships",
                schemes: [
                    { title: "Government Scholarships", description: "Various state and central government scholarship schemes for eligible students." },
                    { title: "Merit Scholarships", description: "Financial rewards for outstanding academic excellence and performance." },
                    { title: "Reservation Scholarships", description: "Dedicated scholarships for SC/ST, OBC, and minority category students." },
                    { title: "Financial Assistance", description: "Need-based financial aid for economically weaker sections." },
                ],
            },
            gallery_section: {
                heading: "JIT Campus",
                subheading: "Explore vibrant visual moments captured across academic buildings, innovation labs, and student life.",
            },
        },
        status: "published",
    },
    ...ACADEMICS_BASELINE_BLOCKS,
    ...ADMISSIONS_PLACEMENTS_RESEARCH_BASELINE_BLOCKS,
    ...CAMPUS_FACILITIES_PORTAL_BASELINE_BLOCKS,
};

/**
 * Generates a deterministic, collision-free content-block key for any public route.
 * Example: '/about/highlights' -> 'page_about_highlights'
 * Example: '/about/college/profile' -> 'page_about_college_profile'
 */
export { getContentBlockKeyForRoute } from "@/types/section-blocks";

/**
 * Resolves a single content block by its unique key.
 * Falls back cleanly to `BASELINE_CONTENT_BLOCKS` if the database record is missing.
 */
export const getPublicContentBlock = cache(
    async (key: string): Promise<PublicContentBlock | null> => {
        const cleanKey = key.trim().toLowerCase();

        if (
            !process.env.NEXT_PUBLIC_SUPABASE_URL ||
            !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        ) {
            return BASELINE_CONTENT_BLOCKS[cleanKey] || null;
        }

        try {
            const supabase = await createClient();
            const { data, error } = await supabase
                .from("content_blocks")
                .select("id, key, title, block_type, content, structured_data, status, updated_at")
                .eq("key", cleanKey)
                .in("status", ["published", "archived"])
                .maybeSingle();

            if (error || !data || data.status !== "published") {
                return BASELINE_CONTENT_BLOCKS[cleanKey] || null;
            }

            return {
                id: data.id,
                key: data.key,
                title: data.title,
                block_type: data.block_type || "markdown",
                content: data.content || "",
                structured_data: (data.structured_data as Record<string, unknown>) || {},
                status: data.status,
                updated_at: data.updated_at,
            };
        } catch {
            return BASELINE_CONTENT_BLOCKS[cleanKey] || null;
        }
    }
);

/**
 * Resolves multiple content blocks in a single query by their keys.
 */
export const getPublicContentBlocks = cache(
    async (keys: string[]): Promise<Record<string, PublicContentBlock>> => {
        const cleanKeys = keys.map((k) => k.trim().toLowerCase());
        const result: Record<string, PublicContentBlock> = {};

        // Prepopulate from baseline
        for (const k of cleanKeys) {
            if (BASELINE_CONTENT_BLOCKS[k]) {
                result[k] = BASELINE_CONTENT_BLOCKS[k];
            }
        }

        if (
            !process.env.NEXT_PUBLIC_SUPABASE_URL ||
            !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
            cleanKeys.length === 0
        ) {
            return result;
        }

        try {
            const supabase = await createClient();
            const { data, error } = await supabase
                .from("content_blocks")
                .select("id, key, title, block_type, content, structured_data, status, updated_at")
                .in("key", cleanKeys)
                .eq("status", "published");

            if (error || !Array.isArray(data)) {
                return result;
            }

            for (const item of data) {
                result[item.key] = {
                    id: item.id,
                    key: item.key,
                    title: item.title,
                    block_type: item.block_type || "markdown",
                    content: item.content || "",
                    structured_data: (item.structured_data as Record<string, unknown>) || {},
                    status: item.status,
                    updated_at: item.updated_at,
                };
            }

            return result;
        } catch {
            return result;
        }
    }
);
