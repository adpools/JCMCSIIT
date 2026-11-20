/**
 * Complete Hierarchical Website Route Catalog (100% Coverage: 161 Public Routes)
 * John Cox Memorial C.S.I Institute of Technology
 */

export interface RouteItem {
    id: string;
    routePath: string;
    title: string;
    section: string;
    blockKey: string;
    isDynamic: boolean;
}

export interface WebsiteSection {
    id: string;
    title: string;
    iconName: string;
    description: string;
    routes: RouteItem[];
}

export const ALL_PUBLIC_ROUTES: RouteItem[] = [
    {
        "id": "route-1",
        "routePath": "/",
        "title": "Homepage",
        "section": "homepage",
        "blockKey": "page_home",
        "isDynamic": false
    },
    {
        "id": "route-2",
        "routePath": "/about",
        "title": "About JCMC SIIT",
        "section": "about",
        "blockKey": "page_about",
        "isDynamic": false
    },
    {
        "id": "route-3",
        "routePath": "/about/accreditation",
        "title": "Accreditation",
        "section": "about",
        "blockKey": "page_about_accreditation",
        "isDynamic": false
    },
    {
        "id": "route-4",
        "routePath": "/about/anti-ragging",
        "title": "Anti-Ragging Cell",
        "section": "about",
        "blockKey": "page_about_anti_ragging",
        "isDynamic": false
    },
    {
        "id": "route-5",
        "routePath": "/about/campus-overview/aerial-view",
        "title": "Campus Aerial View",
        "section": "about",
        "blockKey": "page_about_campus_overview_aerial_view",
        "isDynamic": false
    },
    {
        "id": "route-6",
        "routePath": "/about/campus-overview/clubs",
        "title": "Campus Clubs",
        "section": "about",
        "blockKey": "page_about_campus_overview_clubs",
        "isDynamic": false
    },
    {
        "id": "route-7",
        "routePath": "/about/campus-overview/housing",
        "title": "Student Housing",
        "section": "about",
        "blockKey": "page_about_campus_overview_housing",
        "isDynamic": false
    },
    {
        "id": "route-8",
        "routePath": "/about/campus-overview/location",
        "title": "Campus Location",
        "section": "about",
        "blockKey": "page_about_campus_overview_location",
        "isDynamic": false
    },
    {
        "id": "route-9",
        "routePath": "/about/campus-overview/route-map",
        "title": "Route Map",
        "section": "about",
        "blockKey": "page_about_campus_overview_route_map",
        "isDynamic": false
    },
    {
        "id": "route-10",
        "routePath": "/about/campus-overview/tour",
        "title": "Virtual Tour",
        "section": "about",
        "blockKey": "page_about_campus_overview_tour",
        "isDynamic": false
    },
    {
        "id": "route-11",
        "routePath": "/about/campus-overview/visit",
        "title": "Visit Campus",
        "section": "about",
        "blockKey": "page_about_campus_overview_visit",
        "isDynamic": false
    },
    {
        "id": "route-12",
        "routePath": "/about/careers",
        "title": "Careers",
        "section": "about",
        "blockKey": "page_about_careers",
        "isDynamic": false
    },
    {
        "id": "route-13",
        "routePath": "/about/college/administrative-council",
        "title": "Administrative Council",
        "section": "about",
        "blockKey": "page_about_college_administrative_council",
        "isDynamic": false
    },
    {
        "id": "route-14",
        "routePath": "/about/college/bursar",
        "title": "Bursar",
        "section": "about",
        "blockKey": "page_about_college_bursar",
        "isDynamic": false
    },
    {
        "id": "route-15",
        "routePath": "/about/college/chairman",
        "title": "Chairman & Manager",
        "section": "about",
        "blockKey": "page_about_college_chairman",
        "isDynamic": false
    },
    {
        "id": "route-16",
        "routePath": "/about/college/college-council",
        "title": "College Council",
        "section": "about",
        "blockKey": "page_about_college_college_council",
        "isDynamic": false
    },
    {
        "id": "route-17",
        "routePath": "/about/college/deans/academic",
        "title": "Dean (Academic)",
        "section": "about",
        "blockKey": "page_about_college_deans_academic",
        "isDynamic": false
    },
    {
        "id": "route-18",
        "routePath": "/about/college/governing-body",
        "title": "Governing Body",
        "section": "about",
        "blockKey": "page_about_college_governing_body",
        "isDynamic": false
    },
    {
        "id": "route-19",
        "routePath": "/about/college/mandatory-disclosure",
        "title": "Mandatory Disclosure",
        "section": "about",
        "blockKey": "page_about_college_mandatory_disclosure",
        "isDynamic": false
    },
    {
        "id": "route-20",
        "routePath": "/about/college/principal",
        "title": "Principal's Message",
        "section": "about",
        "blockKey": "page_about_college_principal",
        "isDynamic": false
    },
    {
        "id": "route-21",
        "routePath": "/about/college/profile",
        "title": "About the College",
        "section": "about",
        "blockKey": "page_about_college_profile",
        "isDynamic": false
    },
    {
        "id": "route-22",
        "routePath": "/about/college/service-rules",
        "title": "Service Rules",
        "section": "about",
        "blockKey": "page_about_college_service_rules",
        "isDynamic": false
    },
    {
        "id": "route-23",
        "routePath": "/about/college/vice-principal",
        "title": "Vice Principal",
        "section": "about",
        "blockKey": "page_about_college_vice_principal",
        "isDynamic": false
    },
    {
        "id": "route-24",
        "routePath": "/about/college/vision-mission",
        "title": "Vision & Mission",
        "section": "about",
        "blockKey": "page_about_college_vision_mission",
        "isDynamic": false
    },
    {
        "id": "route-25",
        "routePath": "/about/emergency",
        "title": "Emergency Contacts",
        "section": "about",
        "blockKey": "page_about_emergency",
        "isDynamic": false
    },
    {
        "id": "route-26",
        "routePath": "/about/faculty-positions",
        "title": "Faculty Positions",
        "section": "about",
        "blockKey": "page_about_faculty_positions",
        "isDynamic": false
    },
    {
        "id": "route-27",
        "routePath": "/about/highlights",
        "title": "Why Choose JIT (Highlights)",
        "section": "about",
        "blockKey": "page_about_highlights",
        "isDynamic": false
    },
    {
        "id": "route-28",
        "routePath": "/about/history",
        "title": "History & Heritage",
        "section": "about",
        "blockKey": "page_about_history",
        "isDynamic": false
    },
    {
        "id": "route-29",
        "routePath": "/about/iqac",
        "title": "IQAC",
        "section": "about",
        "blockKey": "page_about_iqac",
        "isDynamic": false
    },
    {
        "id": "route-30",
        "routePath": "/about/our-chairman",
        "title": "Our Chairman",
        "section": "about",
        "blockKey": "page_about_our_chairman",
        "isDynamic": false
    },
    {
        "id": "route-31",
        "routePath": "/academics",
        "title": "Academics Overview",
        "section": "academics",
        "blockKey": "page_academics",
        "isDynamic": false
    },
    {
        "id": "route-32",
        "routePath": "/academics/academic-calendar",
        "title": "Academic Calendar",
        "section": "academics",
        "blockKey": "page_academics_academic_calendar",
        "isDynamic": false
    },
    {
        "id": "route-33",
        "routePath": "/academics/advisory-system",
        "title": "Advisory System",
        "section": "academics",
        "blockKey": "page_academics_advisory_system",
        "isDynamic": false
    },
    {
        "id": "route-34",
        "routePath": "/academics/courses/[slug]",
        "title": "Detail",
        "section": "academics",
        "blockKey": "page_academics_courses_slug_",
        "isDynamic": true
    },
    {
        "id": "route-35",
        "routePath": "/academics/departments",
        "title": "Departments Directory",
        "section": "academics",
        "blockKey": "page_academics_departments",
        "isDynamic": false
    },
    {
        "id": "route-36",
        "routePath": "/academics/departments/[slug]",
        "title": "Detail",
        "section": "academics",
        "blockKey": "page_academics_departments_slug_",
        "isDynamic": true
    },
    {
        "id": "route-37",
        "routePath": "/academics/departments/aiml",
        "title": "Artificial Intelligence & Machine Learning",
        "section": "academics",
        "blockKey": "page_academics_departments_aiml",
        "isDynamic": false
    },
    {
        "id": "route-38",
        "routePath": "/academics/departments/biomedical-robotic",
        "title": "Biomedical & Robotic Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_biomedical_robotic",
        "isDynamic": false
    },
    {
        "id": "route-39",
        "routePath": "/academics/departments/ce",
        "title": "Civil Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_ce",
        "isDynamic": false
    },
    {
        "id": "route-40",
        "routePath": "/academics/departments/civil",
        "title": "Civil Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_civil",
        "isDynamic": false
    },
    {
        "id": "route-41",
        "routePath": "/academics/departments/cse",
        "title": "Computer Science & Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_cse",
        "isDynamic": false
    },
    {
        "id": "route-42",
        "routePath": "/academics/departments/diploma-civil-engineering",
        "title": "Diploma in Civil Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_diploma_civil_engineering",
        "isDynamic": false
    },
    {
        "id": "route-43",
        "routePath": "/academics/departments/diploma-computer-engineering",
        "title": "Diploma in Computer Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_diploma_computer_engineering",
        "isDynamic": false
    },
    {
        "id": "route-44",
        "routePath": "/academics/departments/diploma-electrical-engineering",
        "title": "Diploma in Electrical Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_diploma_electrical_engineering",
        "isDynamic": false
    },
    {
        "id": "route-45",
        "routePath": "/academics/departments/diploma-electronics-communication",
        "title": "Diploma in Electronics & Communication",
        "section": "academics",
        "blockKey": "page_academics_departments_diploma_electronics_communication",
        "isDynamic": false
    },
    {
        "id": "route-46",
        "routePath": "/academics/departments/diploma-mechanical-engineering",
        "title": "Diploma in Mechanical Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_diploma_mechanical_engineering",
        "isDynamic": false
    },
    {
        "id": "route-47",
        "routePath": "/academics/departments/ece",
        "title": "Electronics & Communication Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_ece",
        "isDynamic": false
    },
    {
        "id": "route-48",
        "routePath": "/academics/departments/eee",
        "title": "Electrical & Electronics Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_eee",
        "isDynamic": false
    },
    {
        "id": "route-49",
        "routePath": "/academics/departments/me",
        "title": "Mechanical Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_me",
        "isDynamic": false
    },
    {
        "id": "route-50",
        "routePath": "/academics/departments/mechanical",
        "title": "Mechanical Engineering",
        "section": "academics",
        "blockKey": "page_academics_departments_mechanical",
        "isDynamic": false
    },
    {
        "id": "route-51",
        "routePath": "/academics/departments/office-administration",
        "title": "Office Administration",
        "section": "academics",
        "blockKey": "page_academics_departments_office_administration",
        "isDynamic": false
    },
    {
        "id": "route-52",
        "routePath": "/academics/departments/science-humanities",
        "title": "Science & Humanities",
        "section": "academics",
        "blockKey": "page_academics_departments_science_humanities",
        "isDynamic": false
    },
    {
        "id": "route-53",
        "routePath": "/academics/ecampus",
        "title": "Ecampus",
        "section": "academics",
        "blockKey": "page_academics_ecampus",
        "isDynamic": false
    },
    {
        "id": "route-54",
        "routePath": "/academics/emagazine/attitude",
        "title": "Attitude",
        "section": "academics",
        "blockKey": "page_academics_emagazine_attitude",
        "isDynamic": false
    },
    {
        "id": "route-55",
        "routePath": "/academics/emagazine/inkdrops",
        "title": "Inkdrops",
        "section": "academics",
        "blockKey": "page_academics_emagazine_inkdrops",
        "isDynamic": false
    },
    {
        "id": "route-56",
        "routePath": "/academics/faculty",
        "title": "Faculty Directory",
        "section": "academics",
        "blockKey": "page_academics_faculty",
        "isDynamic": false
    },
    {
        "id": "route-57",
        "routePath": "/academics/faculty/[slug]",
        "title": "Detail",
        "section": "academics",
        "blockKey": "page_academics_faculty_slug_",
        "isDynamic": true
    },
    {
        "id": "route-58",
        "routePath": "/academics/instructions/college-uniform",
        "title": "College Uniform",
        "section": "academics",
        "blockKey": "page_academics_instructions_college_uniform",
        "isDynamic": false
    },
    {
        "id": "route-59",
        "routePath": "/academics/instructions/rules-regulations",
        "title": "Rules Regulations",
        "section": "academics",
        "blockKey": "page_academics_instructions_rules_regulations",
        "isDynamic": false
    },
    {
        "id": "route-60",
        "routePath": "/academics/international",
        "title": "International",
        "section": "academics",
        "blockKey": "page_academics_international",
        "isDynamic": false
    },
    {
        "id": "route-61",
        "routePath": "/academics/mooc/nptel",
        "title": "Nptel",
        "section": "academics",
        "blockKey": "page_academics_mooc_nptel",
        "isDynamic": false
    },
    {
        "id": "route-62",
        "routePath": "/academics/pg",
        "title": "Postgraduate Programmes",
        "section": "academics",
        "blockKey": "page_academics_pg",
        "isDynamic": false
    },
    {
        "id": "route-63",
        "routePath": "/academics/question-bank/ce",
        "title": "Ce",
        "section": "academics",
        "blockKey": "page_academics_question_bank_ce",
        "isDynamic": false
    },
    {
        "id": "route-64",
        "routePath": "/academics/question-bank/cse",
        "title": "Cse",
        "section": "academics",
        "blockKey": "page_academics_question_bank_cse",
        "isDynamic": false
    },
    {
        "id": "route-65",
        "routePath": "/academics/question-bank/ece",
        "title": "Ece",
        "section": "academics",
        "blockKey": "page_academics_question_bank_ece",
        "isDynamic": false
    },
    {
        "id": "route-66",
        "routePath": "/academics/question-bank/eee",
        "title": "Eee",
        "section": "academics",
        "blockKey": "page_academics_question_bank_eee",
        "isDynamic": false
    },
    {
        "id": "route-67",
        "routePath": "/academics/question-bank/me",
        "title": "Me",
        "section": "academics",
        "blockKey": "page_academics_question_bank_me",
        "isDynamic": false
    },
    {
        "id": "route-68",
        "routePath": "/academics/syllabus",
        "title": "Syllabus",
        "section": "academics",
        "blockKey": "page_academics_syllabus",
        "isDynamic": false
    },
    {
        "id": "route-69",
        "routePath": "/academics/syllabus/[department]",
        "title": "Department",
        "section": "academics",
        "blockKey": "page_academics_syllabus_department_",
        "isDynamic": true
    },
    {
        "id": "route-70",
        "routePath": "/academics/syllabus/[department]/[semester]",
        "title": "Semester",
        "section": "academics",
        "blockKey": "page_academics_syllabus_department_semester_",
        "isDynamic": true
    },
    {
        "id": "route-71",
        "routePath": "/academics/syllabus/[scheme]-scheme",
        "title": "Scheme",
        "section": "academics",
        "blockKey": "page_academics_syllabus_scheme_scheme",
        "isDynamic": true
    },
    {
        "id": "route-72",
        "routePath": "/academics/toppers",
        "title": "Toppers",
        "section": "academics",
        "blockKey": "page_academics_toppers",
        "isDynamic": false
    },
    {
        "id": "route-73",
        "routePath": "/academics/ug",
        "title": "B.Tech Undergraduate Programmes",
        "section": "academics",
        "blockKey": "page_academics_ug",
        "isDynamic": false
    },
    {
        "id": "route-74",
        "routePath": "/accessibility",
        "title": "Accessibility Statement",
        "section": "downloads-legal",
        "blockKey": "page_accessibility",
        "isDynamic": false
    },
    {
        "id": "route-75",
        "routePath": "/admissions",
        "title": "Admissions Overview",
        "section": "admissions",
        "blockKey": "page_admissions",
        "isDynamic": false
    },
    {
        "id": "route-76",
        "routePath": "/admissions/application",
        "title": "Apply Online",
        "section": "admissions",
        "blockKey": "page_admissions_application",
        "isDynamic": false
    },
    {
        "id": "route-77",
        "routePath": "/admissions/application-form",
        "title": "Apply Online",
        "section": "admissions",
        "blockKey": "page_admissions_application_form",
        "isDynamic": false
    },
    {
        "id": "route-78",
        "routePath": "/admissions/apply",
        "title": "Apply Online",
        "section": "admissions",
        "blockKey": "page_admissions_apply",
        "isDynamic": false
    },
    {
        "id": "route-79",
        "routePath": "/admissions/e-brochure",
        "title": "E-Brochure",
        "section": "admissions",
        "blockKey": "page_admissions_e_brochure",
        "isDynamic": false
    },
    {
        "id": "route-80",
        "routePath": "/admissions/fees-scholarships",
        "title": "Fees & Scholarships",
        "section": "admissions",
        "blockKey": "page_admissions_fees_scholarships",
        "isDynamic": false
    },
    {
        "id": "route-81",
        "routePath": "/admissions/financial-aid",
        "title": "Financial Aid",
        "section": "admissions",
        "blockKey": "page_admissions_financial_aid",
        "isDynamic": false
    },
    {
        "id": "route-82",
        "routePath": "/admissions/keam-prospectus",
        "title": "KEAM Prospectus",
        "section": "admissions",
        "blockKey": "page_admissions_keam_prospectus",
        "isDynamic": false
    },
    {
        "id": "route-83",
        "routePath": "/admissions/payment",
        "title": "Online Fee Payment",
        "section": "admissions",
        "blockKey": "page_admissions_payment",
        "isDynamic": false
    },
    {
        "id": "route-84",
        "routePath": "/admissions/pg",
        "title": "Pg",
        "section": "admissions",
        "blockKey": "page_admissions_pg",
        "isDynamic": false
    },
    {
        "id": "route-85",
        "routePath": "/admissions/preparation-tests",
        "title": "Preparation Tests",
        "section": "admissions",
        "blockKey": "page_admissions_preparation_tests",
        "isDynamic": false
    },
    {
        "id": "route-86",
        "routePath": "/admissions/ug",
        "title": "Ug",
        "section": "admissions",
        "blockKey": "page_admissions_ug",
        "isDynamic": false
    },
    {
        "id": "route-87",
        "routePath": "/alumni",
        "title": "Alumni Network",
        "section": "campus-life",
        "blockKey": "page_alumni",
        "isDynamic": false
    },
    {
        "id": "route-88",
        "routePath": "/campus-life",
        "title": "Campus Life Overview",
        "section": "campus-life",
        "blockKey": "page_campus_life",
        "isDynamic": false
    },
    {
        "id": "route-89",
        "routePath": "/campus-life/alumni",
        "title": "Alumni Network",
        "section": "campus-life",
        "blockKey": "page_campus_life_alumni",
        "isDynamic": false
    },
    {
        "id": "route-90",
        "routePath": "/campus-life/alumni-meet",
        "title": "Alumni Meet",
        "section": "campus-life",
        "blockKey": "page_campus_life_alumni_meet",
        "isDynamic": false
    },
    {
        "id": "route-91",
        "routePath": "/campus-life/alumni/giving",
        "title": "Giving",
        "section": "campus-life",
        "blockKey": "page_campus_life_alumni_giving",
        "isDynamic": false
    },
    {
        "id": "route-92",
        "routePath": "/campus-life/nss",
        "title": "NSS Cell",
        "section": "campus-life",
        "blockKey": "page_campus_life_nss",
        "isDynamic": false
    },
    {
        "id": "route-93",
        "routePath": "/campus-life/student-support/arts-committee",
        "title": "Arts Committee",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_arts_committee",
        "isDynamic": false
    },
    {
        "id": "route-94",
        "routePath": "/campus-life/student-support/clubs/alumni",
        "title": "Alumni",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_clubs_alumni",
        "isDynamic": false
    },
    {
        "id": "route-95",
        "routePath": "/campus-life/student-support/clubs/counselling",
        "title": "Counselling",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_clubs_counselling",
        "isDynamic": false
    },
    {
        "id": "route-96",
        "routePath": "/campus-life/student-support/clubs/energy",
        "title": "Energy",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_clubs_energy",
        "isDynamic": false
    },
    {
        "id": "route-97",
        "routePath": "/campus-life/student-support/clubs/plantations",
        "title": "Plantations",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_clubs_plantations",
        "isDynamic": false
    },
    {
        "id": "route-98",
        "routePath": "/campus-life/student-support/clubs/pta",
        "title": "Pta",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_clubs_pta",
        "isDynamic": false
    },
    {
        "id": "route-99",
        "routePath": "/campus-life/student-support/clubs/scholarship",
        "title": "Scholarship",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_clubs_scholarship",
        "isDynamic": false
    },
    {
        "id": "route-100",
        "routePath": "/campus-life/student-support/clubs/scm",
        "title": "Scm",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_clubs_scm",
        "isDynamic": false
    },
    {
        "id": "route-101",
        "routePath": "/campus-life/student-support/grievance/aicte-feedback",
        "title": "Aicte Feedback",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_grievance_aicte_feedback",
        "isDynamic": false
    },
    {
        "id": "route-102",
        "routePath": "/campus-life/student-support/grievance/dac",
        "title": "Dac",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_grievance_dac",
        "isDynamic": false
    },
    {
        "id": "route-103",
        "routePath": "/campus-life/student-support/grievance/icc",
        "title": "Icc",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_grievance_icc",
        "isDynamic": false
    },
    {
        "id": "route-104",
        "routePath": "/campus-life/student-support/grievance/online",
        "title": "Online",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_grievance_online",
        "isDynamic": false
    },
    {
        "id": "route-105",
        "routePath": "/campus-life/student-support/grievance/sgrc",
        "title": "Sgrc",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_grievance_sgrc",
        "isDynamic": false
    },
    {
        "id": "route-106",
        "routePath": "/campus-life/student-support/ieee",
        "title": "Ieee",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_ieee",
        "isDynamic": false
    },
    {
        "id": "route-107",
        "routePath": "/campus-life/student-support/placement",
        "title": "Placement",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_placement",
        "isDynamic": false
    },
    {
        "id": "route-108",
        "routePath": "/campus-life/student-support/sports",
        "title": "Sports",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_sports",
        "isDynamic": false
    },
    {
        "id": "route-109",
        "routePath": "/campus-life/student-support/students-council",
        "title": "Students Council",
        "section": "campus-life",
        "blockKey": "page_campus_life_student_support_students_council",
        "isDynamic": false
    },
    {
        "id": "route-110",
        "routePath": "/cells/anti-narcotic",
        "title": "Anti Narcotic",
        "section": "campus-life",
        "blockKey": "page_cells_anti_narcotic",
        "isDynamic": false
    },
    {
        "id": "route-111",
        "routePath": "/cells/anti-ragging",
        "title": "Anti Ragging",
        "section": "campus-life",
        "blockKey": "page_cells_anti_ragging",
        "isDynamic": false
    },
    {
        "id": "route-112",
        "routePath": "/cells/grievance-faculty",
        "title": "Grievance Faculty",
        "section": "campus-life",
        "blockKey": "page_cells_grievance_faculty",
        "isDynamic": false
    },
    {
        "id": "route-113",
        "routePath": "/cells/iedc",
        "title": "Iedc",
        "section": "campus-life",
        "blockKey": "page_cells_iedc",
        "isDynamic": false
    },
    {
        "id": "route-114",
        "routePath": "/cells/ieee",
        "title": "Ieee",
        "section": "campus-life",
        "blockKey": "page_cells_ieee",
        "isDynamic": false
    },
    {
        "id": "route-115",
        "routePath": "/cells/iiic",
        "title": "Iiic",
        "section": "campus-life",
        "blockKey": "page_cells_iiic",
        "isDynamic": false
    },
    {
        "id": "route-116",
        "routePath": "/cells/research-development",
        "title": "Research Development",
        "section": "campus-life",
        "blockKey": "page_cells_research_development",
        "isDynamic": false
    },
    {
        "id": "route-117",
        "routePath": "/cells/women-empowerment",
        "title": "Women Empowerment",
        "section": "campus-life",
        "blockKey": "page_cells_women_empowerment",
        "isDynamic": false
    },
    {
        "id": "route-118",
        "routePath": "/contact",
        "title": "Contact Us",
        "section": "downloads-legal",
        "blockKey": "page_contact",
        "isDynamic": false
    },
    {
        "id": "route-119",
        "routePath": "/copyright",
        "title": "Copyright Notice",
        "section": "downloads-legal",
        "blockKey": "page_copyright",
        "isDynamic": false
    },
    {
        "id": "route-120",
        "routePath": "/downloads/resources/alumni",
        "title": "Alumni",
        "section": "downloads-legal",
        "blockKey": "page_downloads_resources_alumni",
        "isDynamic": false
    },
    {
        "id": "route-121",
        "routePath": "/downloads/resources/directory",
        "title": "Directory",
        "section": "downloads-legal",
        "blockKey": "page_downloads_resources_directory",
        "isDynamic": false
    },
    {
        "id": "route-122",
        "routePath": "/downloads/resources/library",
        "title": "Library",
        "section": "downloads-legal",
        "blockKey": "page_downloads_resources_library",
        "isDynamic": false
    },
    {
        "id": "route-123",
        "routePath": "/downloads/resources/map",
        "title": "Map",
        "section": "downloads-legal",
        "blockKey": "page_downloads_resources_map",
        "isDynamic": false
    },
    {
        "id": "route-124",
        "routePath": "/facilities",
        "title": "Campus Facilities",
        "section": "facilities",
        "blockKey": "page_facilities",
        "isDynamic": false
    },
    {
        "id": "route-125",
        "routePath": "/facilities/campus",
        "title": "Campus & Classrooms",
        "section": "facilities",
        "blockKey": "page_facilities_campus",
        "isDynamic": false
    },
    {
        "id": "route-126",
        "routePath": "/facilities/canteen",
        "title": "Cafeteria & Canteen",
        "section": "facilities",
        "blockKey": "page_facilities_canteen",
        "isDynamic": false
    },
    {
        "id": "route-127",
        "routePath": "/facilities/conference-hall",
        "title": "Conference Hall",
        "section": "facilities",
        "blockKey": "page_facilities_conference_hall",
        "isDynamic": false
    },
    {
        "id": "route-128",
        "routePath": "/facilities/hostel",
        "title": "Hostel Accommodations",
        "section": "facilities",
        "blockKey": "page_facilities_hostel",
        "isDynamic": false
    },
    {
        "id": "route-129",
        "routePath": "/facilities/internet-lab",
        "title": "Internet & Computing Lab",
        "section": "facilities",
        "blockKey": "page_facilities_internet_lab",
        "isDynamic": false
    },
    {
        "id": "route-130",
        "routePath": "/facilities/library",
        "title": "Central Library",
        "section": "facilities",
        "blockKey": "page_facilities_library",
        "isDynamic": false
    },
    {
        "id": "route-131",
        "routePath": "/facilities/transportation",
        "title": "College Transportation",
        "section": "facilities",
        "blockKey": "page_facilities_transportation",
        "isDynamic": false
    },
    {
        "id": "route-132",
        "routePath": "/facilities/workshop",
        "title": "Engineering Workshops",
        "section": "facilities",
        "blockKey": "page_facilities_workshop",
        "isDynamic": false
    },
    {
        "id": "route-133",
        "routePath": "/faculty/[slug]",
        "title": "Detail",
        "section": "academics",
        "blockKey": "page_faculty_slug_",
        "isDynamic": true
    },
    {
        "id": "route-134",
        "routePath": "/gallery",
        "title": "Photo Gallery",
        "section": "news-events",
        "blockKey": "page_gallery",
        "isDynamic": false
    },
    {
        "id": "route-135",
        "routePath": "/general/5717 ashok leyland pricol.pdf",
        "title": "5717 Ashok Leyland Pricol.Pdf",
        "section": "downloads-legal",
        "blockKey": "page_general_5717_ashok_leyland_pricol_pdf",
        "isDynamic": false
    },
    {
        "id": "route-136",
        "routePath": "/general/KL01AW7764",
        "title": "KL01AW7764",
        "section": "downloads-legal",
        "blockKey": "page_general_kl01aw7764",
        "isDynamic": false
    },
    {
        "id": "route-137",
        "routePath": "/news-events/events",
        "title": "Upcoming Events",
        "section": "news-events",
        "blockKey": "page_news_events_events",
        "isDynamic": false
    },
    {
        "id": "route-138",
        "routePath": "/news-events/events/[slug]",
        "title": "Detail",
        "section": "news-events",
        "blockKey": "page_news_events_events_slug_",
        "isDynamic": true
    },
    {
        "id": "route-139",
        "routePath": "/news-events/gallery",
        "title": "Photo Gallery",
        "section": "news-events",
        "blockKey": "page_news_events_gallery",
        "isDynamic": false
    },
    {
        "id": "route-140",
        "routePath": "/news-events/news",
        "title": "Campus News",
        "section": "news-events",
        "blockKey": "page_news_events_news",
        "isDynamic": false
    },
    {
        "id": "route-141",
        "routePath": "/news-events/news/[slug]",
        "title": "Detail",
        "section": "news-events",
        "blockKey": "page_news_events_news_slug_",
        "isDynamic": true
    },
    {
        "id": "route-142",
        "routePath": "/news-events/news/admission-2026",
        "title": "Admission 2026",
        "section": "news-events",
        "blockKey": "page_news_events_news_admission_2026",
        "isDynamic": false
    },
    {
        "id": "route-143",
        "routePath": "/news-events/news/job-fair-26",
        "title": "Job Fair 26",
        "section": "news-events",
        "blockKey": "page_news_events_news_job_fair_26",
        "isDynamic": false
    },
    {
        "id": "route-144",
        "routePath": "/news-events/news/nba-accredited",
        "title": "Nba Accredited",
        "section": "news-events",
        "blockKey": "page_news_events_news_nba_accredited",
        "isDynamic": false
    },
    {
        "id": "route-145",
        "routePath": "/news-events/news/ncriesr-25",
        "title": "Ncriesr 25",
        "section": "news-events",
        "blockKey": "page_news_events_news_ncriesr_25",
        "isDynamic": false
    },
    {
        "id": "route-146",
        "routePath": "/news-events/news/placed-students",
        "title": "Placed Students",
        "section": "news-events",
        "blockKey": "page_news_events_news_placed_students",
        "isDynamic": false
    },
    {
        "id": "route-147",
        "routePath": "/news-events/news/power-quiz-winners",
        "title": "Power Quiz Winners",
        "section": "news-events",
        "blockKey": "page_news_events_news_power_quiz_winners",
        "isDynamic": false
    },
    {
        "id": "route-148",
        "routePath": "/non-discrimination",
        "title": "Non-Discrimination Policy",
        "section": "downloads-legal",
        "blockKey": "page_non_discrimination",
        "isDynamic": false
    },
    {
        "id": "route-149",
        "routePath": "/onlinepayment",
        "title": "Online Fee Payment",
        "section": "admissions",
        "blockKey": "page_onlinepayment",
        "isDynamic": false
    },
    {
        "id": "route-150",
        "routePath": "/placements",
        "title": "Placements Overview",
        "section": "placements",
        "blockKey": "page_placements",
        "isDynamic": false
    },
    {
        "id": "route-151",
        "routePath": "/placements/recruiters",
        "title": "Top Recruiters",
        "section": "placements",
        "blockKey": "page_placements_recruiters",
        "isDynamic": false
    },
    {
        "id": "route-152",
        "routePath": "/placements/statistics",
        "title": "Placement Statistics",
        "section": "placements",
        "blockKey": "page_placements_statistics",
        "isDynamic": false
    },
    {
        "id": "route-153",
        "routePath": "/privacy",
        "title": "Privacy Policy",
        "section": "downloads-legal",
        "blockKey": "page_privacy",
        "isDynamic": false
    },
    {
        "id": "route-154",
        "routePath": "/research",
        "title": "Research & Innovation",
        "section": "research",
        "blockKey": "page_research",
        "isDynamic": false
    },
    {
        "id": "route-155",
        "routePath": "/research/[slug]",
        "title": "Detail",
        "section": "research",
        "blockKey": "page_research_slug_",
        "isDynamic": true
    },
    {
        "id": "route-156",
        "routePath": "/research/centers",
        "title": "Research Centres",
        "section": "research",
        "blockKey": "page_research_centers",
        "isDynamic": false
    },
    {
        "id": "route-157",
        "routePath": "/research/iic",
        "title": "Institution's Innovation Council (IIC)",
        "section": "research",
        "blockKey": "page_research_iic",
        "isDynamic": false
    },
    {
        "id": "route-158",
        "routePath": "/research/labs",
        "title": "Specialized Labs",
        "section": "research",
        "blockKey": "page_research_labs",
        "isDynamic": false
    },
    {
        "id": "route-159",
        "routePath": "/search",
        "title": "Search",
        "section": "downloads-legal",
        "blockKey": "page_search",
        "isDynamic": false
    },
    {
        "id": "route-160",
        "routePath": "/terms",
        "title": "Terms of Service",
        "section": "downloads-legal",
        "blockKey": "page_terms",
        "isDynamic": false
    },
    {
        "id": "route-161",
        "routePath": "/trademarks",
        "title": "Trademarks & Brand",
        "section": "downloads-legal",
        "blockKey": "page_trademarks",
        "isDynamic": false
    }
];

export const WEBSITE_SECTIONS: WebsiteSection[] = [
    {
        "id": "homepage",
        "title": "1. Homepage",
        "iconName": "Home",
        "description": "Institutional front page (all 14 sections)"
    },
    {
        "id": "about",
        "title": "2. About JCMC SIIT",
        "iconName": "Building",
        "description": "Governance, leadership, profile & campus overview (29 routes)"
    },
    {
        "id": "academics",
        "title": "3. Academics",
        "iconName": "GraduationCap",
        "description": "Departments, faculty, syllabi & curriculum (44 routes)"
    },
    {
        "id": "admissions",
        "title": "4. Admissions",
        "iconName": "FileText",
        "description": "Apply, fees, prospectus & online payment (13 routes)"
    },
    {
        "id": "placements",
        "title": "5. Placements",
        "iconName": "Briefcase",
        "description": "Recruiters, statistics & CGPU overview (3 routes)"
    },
    {
        "id": "research",
        "title": "6. Research",
        "iconName": "Lightbulb",
        "description": "Innovation council, labs & centres (5 routes)"
    },
    {
        "id": "campus-life",
        "title": "7. Campus Life & Cells",
        "iconName": "Users",
        "description": "Alumni, NSS, clubs, committees & cells (31 routes)"
    },
    {
        "id": "facilities",
        "title": "8. Facilities",
        "iconName": "Compass",
        "description": "Classrooms, hostel, library, transport & canteen (9 routes)"
    },
    {
        "id": "news-events",
        "title": "9. News & Events",
        "iconName": "Calendar",
        "description": "News, events, flagship announcements & gallery (12 routes)"
    },
    {
        "id": "downloads-legal",
        "title": "10. Downloads & Legal",
        "iconName": "Download",
        "description": "Downloads, contact, privacy, policies & search (14 routes)"
    }
].map(sec => ({
    ...sec,
    routes: ALL_PUBLIC_ROUTES.filter(r => r.section === sec.id)
}));

export function findRouteItem(routePathOrSlug: string): RouteItem | undefined {
    const clean = routePathOrSlug.startsWith('/') ? routePathOrSlug : '/' + routePathOrSlug;
    return ALL_PUBLIC_ROUTES.find(r => r.routePath === clean || r.blockKey === routePathOrSlug);
}
