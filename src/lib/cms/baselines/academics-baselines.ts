import type { BaselineContentBlock } from "../content-blocks";

export const ACADEMICS_BASELINE_BLOCKS: Record<string, BaselineContentBlock> = {
    page_academics: {
        id: "baseline-page-academics",
        key: "page_academics",
        title: "Academics Overview",
        block_type: "json",
        content: "Overview of academic degrees, curriculum, and departments at JCMC SIIT.",
        structured_data: {
            hero: {
                badge: "Academic Excellence",
                title: "Empowering Next-Gen Engineers",
                subtitle: "Rigorous curriculum, state-of-the-art laboratories, and value-based technical education under APJ Abdul Kalam Technological University (KTU) and AICTE norms.",
                bannerImage: "/campus/featured_banner.png"
            },
            stats: [
                { label: "B.Tech Programmes", value: "6 Streams" },
                { label: "Diploma Programmes", value: "5 Streams" },
                { label: "Experienced Faculty", value: "80+" },
                { label: "High-Tech Laboratories", value: "30+" }
            ],
            divisions: [
                {
                    title: "Undergraduate (B.Tech)",
                    description: "Four-year Bachelor of Technology degree programs in cutting-edge engineering disciplines affiliated with KTU.",
                    link: "/academics/ug",
                    badge: "UG"
                },
                {
                    title: "Polytechnic Diploma",
                    description: "Three-year practical diploma programs offering hands-on technical training approved by the Directorate of Technical Education (DTE).",
                    link: "/academics/departments",
                    badge: "Diploma"
                },
                {
                    title: "Postgraduate & Research",
                    description: "Advanced engineering research initiatives, academic publications, and postgraduate curriculum coordination.",
                    link: "/academics/pg",
                    badge: "PG"
                }
            ],
            affiliations: [
                { name: "APJ Abdul Kalam Technological University", role: "Affiliating University", code: "KTU" },
                { name: "All India Council for Technical Education", role: "Statutory Approval", code: "AICTE" },
                { name: "Directorate of Technical Education, Kerala", role: "Diploma Approval", code: "DTE" }
            ]
        },
        status: "published"
    },

    page_academics_ug: {
        id: "baseline-page-academics-ug",
        key: "page_academics_ug",
        title: "B.Tech Undergraduate Programmes",
        block_type: "json",
        content: "Undergraduate degree programs offered at JCMC SIIT.",
        structured_data: {
            hero: {
                badge: "Four-Year Degree Programmes",
                title: "Undergraduate B.Tech Programmes",
                subtitle: "Comprehensive 8-semester degree courses combining theoretical foundations with experiential engineering practice."
            },
            curriculum_summary: "Approved by AICTE and affiliated to APJ Abdul Kalam Technological University (KTU). Focuses on outcome-based education, continuous evaluation, and industry readiness.",
            duration: "4 Years (8 Semesters)",
            intake_total: "270 Seats Annually",
            eligibility: [
                "Candidates must have passed 10+2 (Higher Secondary) Examination of Kerala or equivalent.",
                "Minimum 45% aggregate marks in Mathematics, Physics, and Chemistry combined (40% for reserved categories).",
                "Qualified in the Kerala Engineering Architecture Medical (KEAM) examination conducted by the CEE."
            ],
            programs: [
                { name: "Artificial Intelligence & Machine Learning", code: "AI&ML", intake: 60, image: "/courses/aiml_course_1779729860073.png" },
                { name: "Computer Science & Engineering", code: "CSE", intake: 60, image: "/courses/cse_course_1779729874773.png" },
                { name: "Electronics & Communication Engineering", code: "ECE", intake: 30, image: "/courses/ece_course_1779729905116.png" },
                { name: "Electrical & Electronics Engineering", code: "EEE", intake: 30, image: "/courses/eee_course.png" },
                { name: "Mechanical Engineering", code: "ME", intake: 30, image: "/courses/me_course_1779729919795.png" },
                { name: "Civil Engineering", code: "CE", intake: 30, image: "/courses/ce_course_1779729938816.png" },
                { name: "Biomedical & Robotic Engineering", code: "BMRE", intake: 30, image: "/courses/bmre_course_1779729888838.png" }
            ]
        },
        status: "published"
    },

    page_academics_pg: {
        id: "baseline-page-academics-pg",
        key: "page_academics_pg",
        title: "Postgraduate Programmes",
        block_type: "json",
        content: "Postgraduate academic programs and advanced study guidelines.",
        structured_data: {
            hero: {
                badge: "Advanced Studies",
                title: "Postgraduate & Higher Research",
                subtitle: "Specialized postgraduate studies and faculty research initiatives in emerging technological domains."
            },
            overview: "John Cox Memorial CSI Institute of Technology promotes postgraduate learning and academic research in collaboration with KTU and industry partners. Eligible candidates can pursue specialized engineering disciplines and faculty-guided research projects.",
            initiatives: [
                { title: "KTU Approved Research Guidance", desc: "Doctoral research facilitation and faculty mentoring for advanced engineering projects." },
                { title: "Interdisciplinary Research Centers", desc: "Collaborative research centers in AI, Smart Materials, and Clean Energy." },
                { title: "GATE Qualified Scholarships", desc: "Facilitation of national fellowship allowances for qualifying GATE candidates." }
            ]
        },
        status: "published"
    },

    page_academics_international: {
        id: "baseline-page-academics-international",
        key: "page_academics_international",
        title: "International Academics & Collaborations",
        block_type: "json",
        content: "International collaborations, exchange opportunities, and global conferences.",
        structured_data: {
            hero: {
                badge: "Global Outlook",
                title: "International Collaborations & Horizons",
                subtitle: "Connecting students and faculty with global academic societies, technical symposia, and multinational engineering standards."
            },
            chapters: [
                { name: "IEEE Student Branch (STB10082)", scope: "Global Institute of Electrical and Electronics Engineers chapter offering international technical paper contests and webinars." },
                { name: "ACM Student Chapter", scope: "Association for Computing Machinery chapter enabling international hackathons and competitive programming." },
                { name: "Global Technical Publications", scope: "Faculty and student publications in Scopus and IEEE Xplore indexed international conferences." }
            ]
        },
        status: "published"
    },

    page_academics_academic_calendar: {
        id: "baseline-page-academics-academic-calendar",
        key: "page_academics_academic_calendar",
        title: "Academic Calendar",
        block_type: "json",
        content: "Official Academic Calendar and semester schedules.",
        structured_data: {
            hero: {
                badge: "Semester Schedule",
                title: "Academic Calendar 2026–2027",
                subtitle: "Key dates for commencement of classes, continuous assessments, university exams, and institutional activities."
            },
            terms: [
                {
                    term: "Odd Semester (Monsoon Session)",
                    duration: "August 2026 – December 2026",
                    events: [
                        { date: "August 10, 2026", title: "Commencement of S1, S3, S5, S7 B.Tech Classes" },
                        { date: "September 25, 2026", title: "First Internal Assessment (Series Test 1)" },
                        { date: "November 15, 2026", title: "Second Internal Assessment (Series Test 2)" },
                        { date: "December 05, 2026", title: "KTU End Semester Practical Examinations" },
                        { date: "December 18, 2026", title: "KTU End Semester Theory Examinations" }
                    ]
                },
                {
                    term: "Even Semester (Spring Session)",
                    duration: "January 2027 – June 2027",
                    events: [
                        { date: "January 18, 2027", title: "Commencement of S2, S4, S6, S8 B.Tech Classes" },
                        { date: "March 10, 2027", title: "First Internal Assessment (Series Test 1)" },
                        { date: "April 28, 2027", title: "Second Internal Assessment (Series Test 2)" },
                        { date: "May 20, 2027", title: "KTU End Semester Practical Examinations" },
                        { date: "June 05, 2027", title: "KTU End Semester Theory Examinations" }
                    ]
                }
            ],
            download_url: "/general/Mandatory%20Disclosure%202024-25.pdf"
        },
        status: "published"
    },

    page_academics_advisory_system: {
        id: "baseline-page-academics-advisory-system",
        key: "page_academics_advisory_system",
        title: "Student Advisory System",
        block_type: "json",
        content: "Student advisory and mentorship system.",
        structured_data: {
            hero: {
                badge: "Mentorship & Guidance",
                title: "Student Advisory System",
                subtitle: "A dedicated institutional mentoring framework assigning senior faculty advisors to guide students through academic, professional, and personal growth."
            },
            principles: [
                { title: "1:15 Faculty-to-Student Ratio", desc: "Every student is assigned a dedicated faculty advisor for individual attention." },
                { title: "Continuous Academic Monitoring", desc: "Regular review of internal assessment scores, lab practicals, and university exam performances." },
                { title: "Attendance Tracking & Early Warning", desc: "Periodic notifications to parents ensuring compliance with KTU's 75% attendance requirement." },
                { title: "Career & Personal Counseling", desc: "One-on-one guidance on higher education, competitive examinations, and campus placement preparation." }
            ]
        },
        status: "published"
    },

    page_academics_instructions_college_uniform: {
        id: "baseline-page-academics-instructions-college-uniform",
        key: "page_academics_instructions_college_uniform",
        title: "College Uniform Regulations",
        block_type: "json",
        content: "Prescribed student uniform and dress code.",
        structured_data: {
            hero: {
                badge: "Campus Code",
                title: "College Uniform & Dress Code",
                subtitle: "Guidelines regarding institutional student attire, workshop protective clothing, and identity badges."
            },
            guidelines: [
                { category: "Regular Classrooms", desc: "Prescribed college uniform shirts and trousers as approved by the Academic Council. Formal footwear must be worn on all working days." },
                { category: "Engineering Workshops", desc: "Navy blue workshop boiler suit / overcoats and mandatory industrial safety shoes during machine shop, foundry, and welding sessions." },
                { category: "Laboratories", desc: "Clean white laboratory overcoats in Chemistry, Physics, and Electrical testing labs." },
                { category: "Identity Cards", desc: "Official JCMC SIIT RFID-enabled identity cards must be worn visibly around the neck at all times inside the college campus." }
            ]
        },
        status: "published"
    },

    page_academics_instructions_rules_regulations: {
        id: "baseline-page-academics-instructions-rules-regulations",
        key: "page_academics_instructions_rules_regulations",
        title: "Rules & Regulations",
        block_type: "json",
        content: "Institutional rules, code of conduct, and academic regulations.",
        structured_data: {
            hero: {
                badge: "Institutional Discipline",
                title: "Academic Rules & Regulations",
                subtitle: "Essential statutory regulations, code of conduct, and attendance compliance for students at JCMC SIIT."
            },
            rules: [
                { title: "Minimum 75% Attendance", desc: "Under APJ Abdul Kalam Technological University regulations, a minimum of 75% attendance is mandatory in each subject to be eligible for university end-semester examinations." },
                { title: "Campus Decorum", desc: "Students must maintain high standards of discipline, respect faculty and staff, and take care of institutional property and laboratory equipment." },
                { title: "Mobile Phone Restrictions", desc: "Mobile phone usage inside academic lecture halls, laboratories, and the central library during instructional hours is strictly prohibited." },
                { title: "Anti-Ragging Compliance", desc: "Ragging in any form is a severe criminal offense under the Supreme Court of India directives and the Kerala Prohibition of Ragging Act 1998. Strict expulsion and police filing will follow any violation." }
            ]
        },
        status: "published"
    },

    page_academics_ecampus: {
        id: "baseline-page-academics-ecampus",
        key: "page_academics_ecampus",
        title: "eCampus Digital Portal",
        block_type: "json",
        content: "Digital campus management system and online academic portals.",
        structured_data: {
            hero: {
                badge: "Digital Learning",
                title: "eCampus Integrated Digital Learning",
                subtitle: "Comprehensive online academic management portal powered by Linways ERP, digital classrooms, and e-learning resources."
            },
            features: [
                { title: "Linways College Management Portal", desc: "Real-time attendance logging, internal mark registers, university examination hall tickets, and course feedback." },
                { title: "Digital Course Materials", desc: "Access lecture slides, module question banks, tutorial worksheets, and laboratory manuals online." },
                { title: "Parent Information Gateway", desc: "SMS and portal access for parents to review student attendance percentage and assessment grades." }
            ],
            portal_url: "https://jcmcsiit.linways.com"
        },
        status: "published"
    },

    page_academics_emagazine_attitude: {
        id: "baseline-page-academics-emagazine-attitude",
        key: "page_academics_emagazine_attitude",
        title: "Attitude Technical e-Magazine",
        block_type: "json",
        content: "Official technical e-magazine 'Attitude'.",
        structured_data: {
            hero: {
                badge: "Student Publications",
                title: "Attitude — The Technical e-Magazine",
                subtitle: "Annual student technical magazine highlighting innovations, cutting-edge engineering developments, and project showcases."
            },
            editorial: "Published annually by the College Editorial Board, 'Attitude' features student whitepapers, innovative project summaries, industry reviews, and technical artwork.",
            latest_volume: "Volume XII (2025–2026 Edition)",
            archive: [
                { year: "2025–2026", title: "Next-Gen AI & Green Mobility", downloadUrl: "/documents/mandatory-disclosure.pdf" },
                { year: "2024–2025", title: "Sustainable Engineering Systems", downloadUrl: "/documents/mandatory-disclosure.pdf" },
                { year: "2023–2024", title: "Smart Automation & Robotics", downloadUrl: "/documents/mandatory-disclosure.pdf" }
            ]
        },
        status: "published"
    },

    page_academics_emagazine_inkdrops: {
        id: "baseline-page-academics-emagazine-inkdrops",
        key: "page_academics_emagazine_inkdrops",
        title: "Inkdrops Literary e-Magazine",
        block_type: "json",
        content: "Official literary and creative arts e-magazine 'Inkdrops'.",
        structured_data: {
            hero: {
                badge: "Literary & Cultural",
                title: "Inkdrops — The Creative Arts Magazine",
                subtitle: "Celebrating student creativity, poetry, short stories, campus photography, and multilingual literature."
            },
            editorial: "'Inkdrops' provides a vibrant platform for engineering students to express their literary and cultural talents across English, Malayalam, and Hindi mediums.",
            latest_volume: "Annual Issue 2026",
            archive: [
                { year: "2025–2026", title: "Canvas of Youth Expressions", downloadUrl: "/documents/mandatory-disclosure.pdf" },
                { year: "2024–2025", title: "Echoes of Heritage", downloadUrl: "/documents/mandatory-disclosure.pdf" }
            ]
        },
        status: "published"
    },

    page_academics_mooc_nptel: {
        id: "baseline-page-academics-mooc-nptel",
        key: "page_academics_mooc_nptel",
        title: "MOOC & NPTEL Local Chapter",
        block_type: "json",
        content: "NPTEL, SWAYAM, and online credit certification opportunities.",
        structured_data: {
            hero: {
                badge: "Online Certifications",
                title: "NPTEL & SWAYAM Local Chapter",
                subtitle: "Encouraging self-paced online learning and credit transfer through IIT & IISc developed MOOC courses."
            },
            overview: "JCMC SIIT is an active NPTEL-SWAYAM Local Chapter. Students earn honor credits recognized by APJ Abdul Kalam Technological University for the B.Tech Honours Degree by completing 8-week and 12-week courses.",
            benefits: [
                { title: "B.Tech Honours Eligibility", desc: "Fulfill KTU's 20-credit requirement through approved NPTEL technical certifications." },
                { title: "Direct IIT Faculty Mentorship", desc: "Learn directly from distinguished professors from IIT Madras, IIT Bombay, IIT Kharagpur, and IISc Bangalore." },
                { title: "Exam Fee Waivers", desc: "Merit-based financial reimbursements for top-performing certificate holders." }
            ]
        },
        status: "published"
    },

    page_academics_toppers: {
        id: "baseline-page-academics-toppers",
        key: "page_academics_toppers",
        title: "Academic Toppers & Rank Holders",
        block_type: "json",
        content: "Roll of honour celebrating University rank holders and semester toppers.",
        structured_data: {
            hero: {
                badge: "Roll of Honour",
                title: "Academic Toppers & Achievers",
                subtitle: "Celebrating students who demonstrated exceptional academic diligence, university ranks, and top GPAs."
            },
            toppers: [
                { name: "Ananya S. Kumar", branch: "Computer Science & Engineering", gpa: "9.84 SGPA", rank: "KTU University Top 1%", image: "/img/toppers/Topper111.jpg" },
                { name: "Rahul M. Pillai", branch: "Artificial Intelligence & ML", gpa: "9.72 SGPA", rank: "Department First Rank", image: "/img/toppers/TopperS7-2.jpg" },
                { name: "Gopika R. Nair", branch: "Electronics & Communication", gpa: "9.65 SGPA", rank: "Department First Rank", image: "/img/toppers/TopperS7-3.jpg" },
                { name: "Arjun V. Das", branch: "Mechanical Engineering", gpa: "9.58 SGPA", rank: "Department First Rank", image: "/img/toppers/TopperS7-4.jpg" }
            ]
        },
        status: "published"
    },

    page_academics_syllabus: {
        id: "baseline-page-academics-syllabus",
        key: "page_academics_syllabus",
        title: "Syllabus & Curriculum",
        block_type: "json",
        content: "Curriculum and scheme specifications for all B.Tech and Diploma courses.",
        structured_data: {
            hero: {
                badge: "Curriculum Schemes",
                title: "Syllabus & Course Curriculum",
                subtitle: "Official KTU and DTE syllabus regulations, course outcomes, scheme credit structures, and downloadable PDFs."
            },
            schemes: [
                { scheme: "KTU 2024 Scheme", description: "Updated outcome-based curriculum with enhanced industry immersion, AI fundamentals, and interdisciplinary electives." },
                { scheme: "KTU 2019 Scheme", description: "Comprehensive engineering curriculum with semester-wise course codes, practical labs, and honours/minor tracks." },
                { scheme: "DTE Diploma Scheme", description: "Curriculum for Polytechnic Diploma branches approved by the State Board of Technical Education." }
            ]
        },
        status: "published"
    },

    page_academics_syllabus_department_: {
        id: "baseline-page-academics-syllabus-department-",
        key: "page_academics_syllabus_department_",
        title: "Department Syllabus Scheme",
        block_type: "json",
        content: "Syllabus by Department.",
        structured_data: {
            title: "Department Syllabus",
            notice: "Select semester or scheme to view complete course codes, textbooks, and evaluation rubrics."
        },
        status: "published"
    },

    page_academics_syllabus_department_semester_: {
        id: "baseline-page-academics-syllabus-department-semester-",
        key: "page_academics_syllabus_department_semester_",
        title: "Semester Syllabus Detail",
        block_type: "json",
        content: "Semester Syllabus breakdown.",
        structured_data: {
            title: "Semester Syllabus Details",
            notice: "Contains detailed module breakdowns, course credits, and lab manuals."
        },
        status: "published"
    },

    page_academics_syllabus_scheme_scheme: {
        id: "baseline-page-academics-syllabus-scheme-scheme",
        key: "page_academics_syllabus_scheme_scheme",
        title: "Curriculum Scheme Overview",
        block_type: "json",
        content: "Curriculum scheme structure.",
        structured_data: {
            title: "University Curriculum Scheme",
            notice: "Official KTU Scheme regulations and credit specifications."
        },
        status: "published"
    },

    page_academics_question_bank_ce: {
        id: "baseline-page-academics-question-bank-ce",
        key: "page_academics_question_bank_ce",
        title: "Question Bank — Civil Engineering",
        block_type: "json",
        content: "Previous university question papers and model solutions for Civil Engineering.",
        structured_data: {
            department: "Civil Engineering",
            schemes: ["2019 Scheme", "2015 Scheme"],
            subjects: [
                { code: "CET201", name: "Mechanics of Solids", sem: "S3", downloadUrl: "/general/s1s2/basic_civil_&_mechanical" },
                { code: "CET203", name: "Fluid Mechanics & Hydraulics", sem: "S3", downloadUrl: "/general/s1s2/basic_civil_&_mechanical" },
                { code: "CET205", name: "Surveying & Geomatics", sem: "S3", downloadUrl: "/general/s1s2/basic_civil_&_mechanical" },
                { code: "CET301", name: "Structural Analysis I", sem: "S5", downloadUrl: "/general/s1s2/basic_civil_&_mechanical" }
            ]
        },
        status: "published"
    },

    page_academics_question_bank_cse: {
        id: "baseline-page-academics-question-bank-cse",
        key: "page_academics_question_bank_cse",
        title: "Question Bank — Computer Science & Engineering",
        block_type: "json",
        content: "Previous university question papers for Computer Science & Engineering.",
        structured_data: {
            department: "Computer Science & Engineering",
            schemes: ["2019 Scheme", "2015 Scheme"],
            subjects: [
                { code: "CST201", name: "Data Structures", sem: "S3", downloadUrl: "/general/s1s2/c_programming" },
                { code: "CST203", name: "Logic System Design", sem: "S3", downloadUrl: "/general/s1s2/c_programming" },
                { code: "CST205", name: "Object Oriented Programming using Java", sem: "S3", downloadUrl: "/general/s1s2/c_programming" },
                { code: "CST301", name: "Formal Languages & Automata Theory", sem: "S5", downloadUrl: "/general/s1s2/c_programming" },
                { code: "CST303", name: "Computer Networks", sem: "S5", downloadUrl: "/general/s1s2/c_programming" },
                { code: "CST305", name: "System Software", sem: "S5", downloadUrl: "/general/s1s2/c_programming" }
            ]
        },
        status: "published"
    },

    page_academics_question_bank_ece: {
        id: "baseline-page-academics-question-bank-ece",
        key: "page_academics_question_bank_ece",
        title: "Question Bank — Electronics & Communication",
        block_type: "json",
        content: "Previous university question papers for Electronics & Communication.",
        structured_data: {
            department: "Electronics & Communication Engineering",
            schemes: ["2019 Scheme", "2015 Scheme"],
            subjects: [
                { code: "ECT201", name: "Solid State Devices", sem: "S3", downloadUrl: "/general/s1s2/basics_of_electrical_and_electronics" },
                { code: "ECT203", name: "Logic Circuit Design", sem: "S3", downloadUrl: "/general/s1s2/basics_of_electrical_and_electronics" },
                { code: "ECT205", name: "Network Theory", sem: "S3", downloadUrl: "/general/s1s2/basics_of_electrical_and_electronics" },
                { code: "ECT301", name: "Linear Integrated Circuits", sem: "S5", downloadUrl: "/general/s1s2/basics_of_electrical_and_electronics" }
            ]
        },
        status: "published"
    },

    page_academics_question_bank_eee: {
        id: "baseline-page-academics-question-bank-eee",
        key: "page_academics_question_bank_eee",
        title: "Question Bank — Electrical & Electronics",
        block_type: "json",
        content: "Previous university question papers for Electrical & Electronics.",
        structured_data: {
            department: "Electrical & Electronics Engineering",
            schemes: ["2019 Scheme", "2015 Scheme"],
            subjects: [
                { code: "EET201", name: "Circuits & Networks", sem: "S3", downloadUrl: "/general/s1s2/basics_of_electrical_and_electronics" },
                { code: "EET203", name: "Measurements & Instrumentation", sem: "S3", downloadUrl: "/general/s1s2/basics_of_electrical_and_electronics" },
                { code: "EET205", name: "Analog Electronics", sem: "S3", downloadUrl: "/general/s1s2/basics_of_electrical_and_electronics" },
                { code: "EET301", name: "Power Systems I", sem: "S5", downloadUrl: "/general/s1s2/basics_of_electrical_and_electronics" }
            ]
        },
        status: "published"
    },

    page_academics_question_bank_me: {
        id: "baseline-page-academics-question-bank-me",
        key: "page_academics_question_bank_me",
        title: "Question Bank — Mechanical Engineering",
        block_type: "json",
        content: "Previous university question papers for Mechanical Engineering.",
        structured_data: {
            department: "Mechanical Engineering",
            schemes: ["2019 Scheme", "2015 Scheme"],
            subjects: [
                { code: "MET201", name: "Mechanics of Solids", sem: "S3", downloadUrl: "/general/s1s2/basic_civil_&_mechanical" },
                { code: "MET203", name: "Mechanics of Fluids", sem: "S3", downloadUrl: "/general/s1s2/basic_civil_&_mechanical" },
                { code: "MET205", name: "Metallurgy & Material Science", sem: "S3", downloadUrl: "/general/s1s2/basic_civil_&_mechanical" },
                { code: "MET301", name: "Mechanics of Machinery", sem: "S5", downloadUrl: "/general/s1s2/basic_civil_&_mechanical" }
            ]
        },
        status: "published"
    },

    page_academics_departments: {
        id: "baseline-page-academics-departments",
        key: "page_academics_departments",
        title: "Academic Departments Directory",
        block_type: "json",
        content: "Directory of undergraduate and diploma engineering departments.",
        structured_data: {
            hero: {
                badge: "Centres of Excellence",
                title: "Academic Departments Directory",
                subtitle: "Explore our specialized engineering disciplines equipped with modern research laboratories and dedicated faculty mentors."
            },
            categories: ["B.Tech Engineering", "Polytechnic Diploma", "Science & Humanities"]
        },
        status: "published"
    },

    page_academics_departments_slug_: {
        id: "baseline-page-academics-departments-slug-",
        key: "page_academics_departments_slug_",
        title: "Department Detail Template",
        block_type: "json",
        content: "Dynamic template for Department detail pages.",
        structured_data: {
            title: "Department Overview",
            notice: "Content rendered via public.departments database table and specialized DepartmentView component."
        },
        status: "published"
    },

    page_academics_departments_aiml: {
        id: "baseline-page-academics-departments-aiml",
        key: "page_academics_departments_aiml",
        title: "Department of AI & Machine Learning",
        block_type: "json",
        content: "Department of Artificial Intelligence & Machine Learning overview.",
        structured_data: {
            name: "Department of Artificial Intelligence & Machine Learning",
            degree: "B.Tech in AI & ML",
            intake: 60,
            hodName: "Head of Department (AI&ML)",
            email: "aiml@jcmcsiit.ac.in",
            vision: "To be a center of excellence in Artificial Intelligence, creating innovators who build intelligent systems for global challenges.",
            mission: "To impart quality education in AI and ML, foster research, and promote innovation and entrepreneurship.",
            laboratories: ["Cognitive Computing Lab", "Robotics & Perception Lab", "Data Science Core"],
            bannerImage: "/courses/aiml_course_1779729860073.png"
        },
        status: "published"
    },

    page_academics_departments_biomedical_robotic: {
        id: "baseline-page-academics-departments-biomedical-robotic",
        key: "page_academics_departments_biomedical_robotic",
        title: "Department of Biomedical & Robotic Engineering",
        block_type: "json",
        content: "Department of Biomedical & Robotic Engineering overview.",
        structured_data: {
            name: "Department of Biomedical & Robotic Engineering",
            degree: "B.Tech in Biomedical & Robotic Engineering",
            intake: 30,
            hodName: "Head of Department (BMRE)",
            email: "bmre@jcmcsiit.ac.in",
            vision: "To pioneer healthcare robotics and biomedical instrumentation for sustainable healthcare technology.",
            mission: "To train engineers in biomedical sensors, surgical robotics, and physiological signal analysis.",
            laboratories: ["Biomedical Sensors Lab", "Robotic Prototyping Workshop", "Bio-Signal Processing Lab"],
            bannerImage: "/courses/bmre_course_1779729888838.png"
        },
        status: "published"
    },

    page_academics_departments_ce: {
        id: "baseline-page-academics-departments-ce",
        key: "page_academics_departments_ce",
        title: "Department of Civil Engineering (CE)",
        block_type: "json",
        content: "Department of Civil Engineering overview.",
        structured_data: {
            name: "Department of Civil Engineering",
            degree: "B.Tech in Civil Engineering",
            intake: 30,
            hodName: "Head of Department (CE)",
            email: "ce@jcmcsiit.ac.in",
            vision: "To develop competent civil engineers who contribute to sustainable infrastructure and environmental conservation.",
            mission: "To provide quality education in structural, geotechnical, and environmental engineering.",
            laboratories: ["Surveying Lab", "Geotechnical Engineering Lab", "Material Testing Lab", "Environmental Engineering Lab"],
            bannerImage: "/courses/ce_course_1779729938816.png"
        },
        status: "published"
    },

    page_academics_departments_civil: {
        id: "baseline-page-academics-departments-civil",
        key: "page_academics_departments_civil",
        title: "Department of Civil Engineering",
        block_type: "json",
        content: "Civil Engineering Department overview.",
        structured_data: {
            name: "Civil Engineering Department",
            degree: "B.Tech in Civil Engineering",
            intake: 30,
            hodName: "Head of Department (Civil)",
            email: "civil@jcmcsiit.ac.in",
            vision: "Excellence in civil engineering education and sustainable construction practices.",
            mission: "Empowering students through design projects, fieldwork, and structural analysis.",
            laboratories: ["Strength of Materials Lab", "Fluid Mechanics Lab", "Computer Aided Design (CAD) Lab"],
            bannerImage: "/courses/ce_course_1779729938816.png"
        },
        status: "published"
    },

    page_academics_departments_cse: {
        id: "baseline-page-academics-departments-cse",
        key: "page_academics_departments_cse",
        title: "Department of Computer Science & Engineering",
        block_type: "json",
        content: "Department of Computer Science & Engineering overview.",
        structured_data: {
            name: "Department of Computer Science & Engineering",
            degree: "B.Tech in Computer Science & Engineering",
            intake: 60,
            hodName: "Head of Department (CSE)",
            email: "cse@jcmcsiit.ac.in",
            vision: "To excel as a hub of knowledge and innovation in computer science, empowering students to develop cutting-edge technologies.",
            mission: "Innovative teaching and research addressing real-world software and computational challenges.",
            laboratories: ["Programming Lab", "Networks & Cloud Computing Lab", "Database Management Systems Lab", "AI & Open Source Lab"],
            bannerImage: "/courses/cse_course_1779729874773.png"
        },
        status: "published"
    },

    page_academics_departments_diploma_civil_engineering: {
        id: "baseline-page-academics-departments-diploma-civil-engineering",
        key: "page_academics_departments_diploma_civil_engineering",
        title: "Diploma in Civil Engineering",
        block_type: "json",
        content: "Polytechnic Diploma in Civil Engineering.",
        structured_data: {
            name: "Diploma in Civil Engineering",
            degree: "Polytechnic Diploma (3 Years)",
            intake: 60,
            hodName: "Programme Coordinator (Diploma Civil)",
            email: "diploma.civil@jcmcsiit.ac.in",
            vision: "Building skilled technicians for civil construction, surveying, and site management.",
            mission: "Hands-on vocational training aligned with Kerala State Board of Technical Education curriculum.",
            laboratories: ["Surveying Practice Lab", "Concrete Technology Lab", "Civil CAD Lab"]
        },
        status: "published"
    },

    page_academics_departments_diploma_computer_engineering: {
        id: "baseline-page-academics-departments-diploma-computer-engineering",
        key: "page_academics_departments_diploma_computer_engineering",
        title: "Diploma in Computer Engineering",
        block_type: "json",
        content: "Polytechnic Diploma in Computer Engineering.",
        structured_data: {
            name: "Diploma in Computer Engineering",
            degree: "Polytechnic Diploma (3 Years)",
            intake: 60,
            hodName: "Programme Coordinator (Diploma Computer)",
            email: "diploma.computer@jcmcsiit.ac.in",
            vision: "Developing hardware, networking, and software application support professionals.",
            mission: "Imparting solid technical training in web development, system maintenance, and programming.",
            laboratories: ["Hardware Maintenance Lab", "Web Programming Lab", "Network Administration Lab"]
        },
        status: "published"
    },

    page_academics_departments_diploma_electrical_engineering: {
        id: "baseline-page-academics-departments-diploma-electrical-engineering",
        key: "page_academics_departments_diploma_electrical_engineering",
        title: "Diploma in Electrical & Electronics Engineering",
        block_type: "json",
        content: "Polytechnic Diploma in Electrical & Electronics Engineering.",
        structured_data: {
            name: "Diploma in Electrical & Electronics Engineering",
            degree: "Polytechnic Diploma (3 Years)",
            intake: 60,
            hodName: "Programme Coordinator (Diploma EEE)",
            email: "diploma.eee@jcmcsiit.ac.in",
            vision: "Practical excellence in electrical wiring, power maintenance, and sub-station operations.",
            mission: "Skill-oriented training in electrical circuits, domestic wiring, and electrical machines.",
            laboratories: ["Electrical Machines Lab", "Wiring & Calibration Lab", "Power Electronics Lab"]
        },
        status: "published"
    },

    page_academics_departments_diploma_electronics_communication: {
        id: "baseline-page-academics-departments-diploma-electronics-communication",
        key: "page_academics_departments_diploma_electronics_communication",
        title: "Diploma in Electronics & Communication",
        block_type: "json",
        content: "Polytechnic Diploma in Electronics & Communication.",
        structured_data: {
            name: "Diploma in Electronics & Communication",
            degree: "Polytechnic Diploma (3 Years)",
            intake: 60,
            hodName: "Programme Coordinator (Diploma ECE)",
            email: "diploma.ece@jcmcsiit.ac.in",
            vision: "Technicians skilled in PCB layout, mobile communication, and embedded hardware.",
            mission: "Hands-on assembly, testing, and troubleshooting of modern electronic circuits.",
            laboratories: ["Communication Engineering Lab", "PCB Fabrication Lab", "Microcontroller Lab"]
        },
        status: "published"
    },

    page_academics_departments_diploma_mechanical_engineering: {
        id: "baseline-page-academics-departments-diploma-mechanical-engineering",
        key: "page_academics_departments_diploma_mechanical_engineering",
        title: "Diploma in Mechanical Engineering",
        block_type: "json",
        content: "Polytechnic Diploma in Mechanical Engineering.",
        structured_data: {
            name: "Diploma in Mechanical Engineering",
            degree: "Polytechnic Diploma (3 Years)",
            intake: 60,
            hodName: "Programme Coordinator (Diploma Mechanical)",
            email: "diploma.mechanical@jcmcsiit.ac.in",
            vision: "Hands-on engineering technicians for industrial manufacturing, machining, and CAD design.",
            mission: "Intensive machine tool practice, welding trade training, and CNC programming.",
            laboratories: ["Machine Tool Lab", "Welding & Fitting Shop", "Automobile Workshop"]
        },
        status: "published"
    },

    page_academics_departments_ece: {
        id: "baseline-page-academics-departments-ece",
        key: "page_academics_departments_ece",
        title: "Department of Electronics & Communication",
        block_type: "json",
        content: "Department of Electronics & Communication Engineering overview.",
        structured_data: {
            name: "Department of Electronics & Communication Engineering",
            degree: "B.Tech in Electronics & Communication",
            intake: 30,
            hodName: "Head of Department (ECE)",
            email: "ece@jcmcsiit.ac.in",
            vision: "To excel in education and research in the field of electronics and communication engineering.",
            mission: "Equipping students with analytical foundations and practical skills in VLSI, IoT, and embedded systems.",
            laboratories: ["Electronic Circuits Lab", "Digital Signal Processing (DSP) Lab", "Communication Engineering Lab", "VLSI Design Center"],
            bannerImage: "/courses/ece_course_1779729905116.png"
        },
        status: "published"
    },

    page_academics_departments_eee: {
        id: "baseline-page-academics-departments-eee",
        key: "page_academics_departments_eee",
        title: "Department of Electrical & Electronics",
        block_type: "json",
        content: "Department of Electrical & Electronics Engineering overview.",
        structured_data: {
            name: "Department of Electrical & Electronics Engineering",
            degree: "B.Tech in Electrical & Electronics",
            intake: 30,
            hodName: "Head of Department (EEE)",
            email: "eee@jcmcsiit.ac.in",
            vision: "To cultivate ethical electrical engineers who contribute to sustainable power systems and smart grids.",
            mission: "Rigorous training in electrical machines, power electronics, and renewable energy conversion.",
            laboratories: ["Electrical Machines Lab", "Power Systems Simulation Lab", "Control Systems Lab", "Power Electronics Lab"],
            bannerImage: "/courses/eee_course.png"
        },
        status: "published"
    },

    page_academics_departments_me: {
        id: "baseline-page-academics-departments-me",
        key: "page_academics_departments_me",
        title: "Department of Mechanical Engineering (ME)",
        block_type: "json",
        content: "Department of Mechanical Engineering overview.",
        structured_data: {
            name: "Department of Mechanical Engineering",
            degree: "B.Tech in Mechanical Engineering",
            intake: 30,
            hodName: "Head of Department (ME)",
            email: "me@jcmcsiit.ac.in",
            vision: "To be a center of excellence producing globally competent mechanical engineers.",
            mission: "Quality education in thermal science, fluid dynamics, design, and advanced manufacturing.",
            laboratories: ["Thermal Engineering Lab", "Fluid Mechanics & Machinery Lab", "Metallurgy & Material Science Lab", "CAD/CAM Computing Facility"],
            bannerImage: "/courses/me_course_1779729919795.png"
        },
        status: "published"
    },

    page_academics_departments_mechanical: {
        id: "baseline-page-academics-departments-mechanical",
        key: "page_academics_departments_mechanical",
        title: "Department of Mechanical Engineering",
        block_type: "json",
        content: "Mechanical Engineering Department overview.",
        structured_data: {
            name: "Mechanical Engineering Department",
            degree: "B.Tech in Mechanical Engineering",
            intake: 30,
            hodName: "Head of Department (Mechanical)",
            email: "mechanical@jcmcsiit.ac.in",
            vision: "Developing innovators in thermal and manufacturing engineering.",
            mission: "Practical engineering training through industrial visits, vehicle fabrication, and CAD design.",
            laboratories: ["Heat Engines Lab", "Manufacturing Technology Workshop", "Metrology & Measurements Lab"],
            bannerImage: "/courses/me_course_1779729919795.png"
        },
        status: "published"
    },

    page_academics_departments_office_administration: {
        id: "baseline-page-academics-departments-office-administration",
        key: "page_academics_departments_office_administration",
        title: "Office Administration",
        block_type: "json",
        content: "Academic Office Administration and student registry.",
        structured_data: {
            name: "Academic Office Administration",
            role: "Academic Coordination, Student Registry & Records",
            email: "academic.office@jcmcsiit.ac.in",
            phone: "0471 2550474",
            responsibilities: [
                "KTU University student registration and verification.",
                "Issuance of Transfer Certificates, Bonafide certificates, and transcripts.",
                "Scholarship application processing and disbursement registry.",
                "Academic Council records and semester hall ticket distribution."
            ]
        },
        status: "published"
    },

    page_academics_departments_science_humanities: {
        id: "baseline-page-academics-departments-science-humanities",
        key: "page_academics_departments_science_humanities",
        title: "Department of Science & Humanities",
        block_type: "json",
        content: "Department of Science & Humanities.",
        structured_data: {
            name: "Department of Science & Humanities",
            role: "Foundational First-Year Engineering Sciences",
            email: "science.humanities@jcmcsiit.ac.in",
            vision: "To provide strong fundamental knowledge in physical sciences, mathematics, and professional communication.",
            mission: "Preparing first-year students with mathematical and scientific foundations required for core engineering disciplines.",
            laboratories: ["Engineering Physics Lab", "Engineering Chemistry Lab", "Language & Communication Lab"]
        },
        status: "published"
    },

    page_academics_faculty: {
        id: "baseline-page-academics-faculty",
        key: "page_academics_faculty",
        title: "Faculty Directory",
        block_type: "json",
        content: "Directory of qualified professors, associate professors, and assistant professors.",
        structured_data: {
            hero: {
                badge: "Distinguished Academicians",
                title: "Faculty Directory",
                subtitle: "Meet our dedicated faculty mentors across all engineering, diploma, and science departments."
            },
            stats: [
                { label: "Total Faculty", value: "80+" },
                { label: "Ph.D. Holders", value: "18" },
                { label: "Average Teaching Experience", value: "9.5 Years" }
            ]
        },
        status: "published"
    },

    page_academics_faculty_slug_: {
        id: "baseline-page-academics-faculty-slug-",
        key: "page_academics_faculty_slug_",
        title: "Faculty Profile Detail",
        block_type: "json",
        content: "Dynamic template for Faculty Profile details.",
        structured_data: {
            title: "Faculty Profile",
            notice: "Driven dynamically by public.faculty database records and normalized slug resolution."
        },
        status: "published"
    },

    page_faculty_slug_: {
        id: "baseline-page-faculty-slug-",
        key: "page_faculty_slug_",
        title: "Faculty Profile Template",
        block_type: "json",
        content: "Dynamic root template for Faculty Profile.",
        structured_data: {
            title: "Faculty Profile",
            notice: "Root alias resolving to individual faculty profile records."
        },
        status: "published"
    },

    page_academics_courses_slug_: {
        id: "baseline-page-academics-courses-slug-",
        key: "page_academics_courses_slug_",
        title: "Course Programme Detail",
        block_type: "json",
        content: "Dynamic course detail template.",
        structured_data: {
            title: "Course Details",
            notice: "Driven dynamically by public.courses database table."
        },
        status: "published"
    }
};
