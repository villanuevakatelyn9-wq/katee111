// Database - Student Records and System Data
const database = {
    // Student records - Real ZSCMST BTLEd ICT Students (Updated from screenshots)
    students: [
        // S.Y 2024-2025 Students (First Year) - From Screenshots
        {
            id: "2024-001",
            name: "ARAMAL, NADIA I.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 1.70, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.72, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.00, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.17, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.16, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 1.97, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.68, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.20, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2024-002",
            name: "CERNA, JASMINE CLAIRE M.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 1.85, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.98, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.10, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.20, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.95, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 1.96, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 1.88, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.61, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.27, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2024-003",
            name: "DINAPO, ANGEL M.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.20, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.08, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.10, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 3.00, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.25, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.01, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.38, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.69, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.33, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2024-004",
            name: "GENERAL, ANGELEEKA L.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 1.55, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.82, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.10, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.12, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.00, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 1.97, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.50, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.20, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2024-005",
            name: "JAILANI, KIMSLYN A.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 1.80, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.68, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.10, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.00, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.15, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.04, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.84, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.18, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2024-006",
            name: "LIM, JELLIE P.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.20, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.18, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.20, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 3.00, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.13, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.16, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.85, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.47, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2024-007",
            name: "SANGILAN, AVIE JANE M.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 1.40, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.80, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.00, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 1.40, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.80, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.19, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 1.62, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.89, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.18, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2024-008",
            name: "TAHA, MAHADIYA A.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 1.50, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.57, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.10, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.57, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.99, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.20, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 1.96, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.58, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.22, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2024-009",
            name: "TAIBI, IBNUBAEL R.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Male",
            grades: {
                "NGEC 1": { units: 3, grade: 1.60, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.58, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.10, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.12, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.99, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.48, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 1.97, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.52, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.09, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2024-010",
            name: "TAMIYANG, NURJAYDA D.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "First Year",
            semester: "1st Semester",
            age: 18,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 1.60, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.58, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.10, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.12, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.99, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.48, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 1.97, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.52, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.09, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        
        // S.Y 2023-2024 Students (Second Year) - From Screenshots
        {
            id: "2023-001",
            name: "CANETE, ERIKA JANE S.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.20, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.09, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.20, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 1.75, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.19, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 1.74, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.10, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.79, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.45, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-002",
            name: "DINDIN, REMY JANE NICOLE D.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 1.85, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.30, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.20, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 1.48, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.88, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 1.51, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.20, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.50, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.30, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-003",
            name: "ELOPRE, JAMARIE",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Male",
            grades: {
                "NGEC 1": { units: 3, grade: 2.00, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.08, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.20, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 1.00, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 1.55, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.50, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.60, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.16, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-004",
            name: "EROT, ARNIE JOY R.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.30, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.30, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.20, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.01, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.28, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 1.64, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.40, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.64, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.31, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-005",
            name: "ISMAEL, RHEYZMA S.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 1.84, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.56, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.10, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.05, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.00, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.35, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.76, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 1.77, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-006",
            name: "MALANG, VON ALLEN",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Male",
            grades: {
                "NGEC 1": { units: 3, grade: 2.40, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.27, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.75, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.65, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.31, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 1.82, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.40, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.83, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.39, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-007",
            name: "MENDOZA, ALAIZA B.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.50, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.38, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.10, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.20, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.00, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.20, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.80, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.20, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-008",
            name: "REYES, CRISCEL",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.25, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.34, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.25, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 1.72, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.92, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 1.56, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.50, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.96, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.25, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-009",
            name: "ROBLES, MARIEL P.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.15, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.20, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.20, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 1.80, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 1.60, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.20, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.60, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.20, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-010",
            name: "SALVA, SHERMIE",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.15, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.20, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.20, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 1.80, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 1.60, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 2.20, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 1.60, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.20, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2023-011",
            name: "TANDIH, DAYANA A.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 19,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.20, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.15, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.38, description: "Mathematics in Modern World" },
                "NGEC 5": { units: 3, grade: 2.10, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.29, description: "Arts Appreciation" },
                "NGEC 7": { units: 3, grade: 2.11, description: "Science, Technology and Society" },
                "PED 1": { units: 3, grade: 1.77, description: "The Child and Adolescent Learner and Learning Principles" },
                "TLE 1": { units: 3, grade: 2.30, description: "Entrepreneurship" },
                "PATHFIT 1": { units: 2, grade: 2.20, description: "Movement Contemporary Training" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        
        // S.Y 2022-2023 Students (Second Year) - From Screenshots
        {
            id: "2022-001",
            name: "ARAHAM, NORWESA",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.17, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.33, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.50, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 1.85, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 1.60, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.70, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 1.98, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 2.37, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 2.00, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 1.43, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2022-002",
            name: "DARING, NURHANA",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.41, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.80, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.50, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 1.94, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 1.50, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.18, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 2.21, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 2.30, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 1.15, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 2.03, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2022-003",
            name: "DIOG, PATRICE DIANNE",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.45, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.70, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.50, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 2.00, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 1.80, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.20, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 2.10, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 2.20, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 1.20, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 1.80, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2022-004",
            name: "DIVINAGRACIA, SAMANTHA VIANCA MARIE",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.04, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 1.67, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.34, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 1.94, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 1.93, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.23, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 1.96, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 2.00, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 1.30, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 1.50, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2022-005",
            name: "ENVIDIADO, RHYZA MAE",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.41, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.75, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.50, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 1.98, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 2.15, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.27, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 2.13, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 2.09, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 1.25, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 2.30, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2022-006",
            name: "FRANCISCO, ALWYN JAN",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Male",
            grades: {
                "NGEC 1": { units: 3, grade: 2.35, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.66, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.50, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 2.06, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 1.80, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.20, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 2.00, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 2.10, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 1.30, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 1.60, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2022-007",
            name: "FRANCISCO, CHRISTOPER JOSH",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Male",
            grades: {
                "NGEC 1": { units: 3, grade: 2.44, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.59, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.50, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 1.80, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 1.98, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.04, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 2.08, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 1.70, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 1.25, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 2.24, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2022-008",
            name: "ISMAEL, JOHAILA",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.36, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.75, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.50, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 1.67, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 1.46, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.94, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 2.08, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 2.23, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 1.18, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 1.69, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2022-009",
            name: "PIOQUINTO, SHERRA",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Female",
            grades: {
                "NGEC 1": { units: 3, grade: 2.17, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.24, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.50, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 1.68, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 1.29, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 2.00, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 2.00, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 1.80, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 1.20, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 1.50, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2022-010",
            name: "RAMISO, KENNETH E.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Second Year",
            semester: "1st Semester",
            age: 20,
            sex: "Male",
            grades: {
                "NGEC 1": { units: 3, grade: 2.26, description: "Understanding the Self" },
                "NGEC 2": { units: 3, grade: 2.04, description: "Reading in Philippine History" },
                "NGEC 4": { units: 3, grade: 2.50, description: "Mathematics in Modern World" },
                "NGEC 7": { units: 3, grade: 1.78, description: "Science, Technology and Society" },
                "NGEC 5": { units: 3, grade: 1.89, description: "Purposive Communication" },
                "NGEC 6": { units: 3, grade: 1.80, description: "Arts Appreciation" },
                "RIZAL": { units: 3, grade: 1.94, description: "Life and Works of Rizal" },
                "TLE 1": { units: 3, grade: 1.36, description: "Entrepreneurship" },
                "NSTP 1": { units: 3, grade: 1.33, description: "National Service Training Program" },
                "PE 1": { units: 2, grade: 1.73, description: "Physical Fitness" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        
        // S.Y 2021-2022 Students (Third Year) - From Screenshots
        {
            id: "2021-001",
            name: "ARAHAM, NORWESA",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Female",
            grades: {
                "ICT 1": { units: 3, grade: 2.40, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 2.44, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.92, description: "Troubleshooting Techniques" },
                "ICT 4": { units: 3, grade: 2.70, description: "Key Drawings" },
                "ICT 5": { units: 3, grade: 1.18, description: "2D Digital Animation" },
                "ICT 6": { units: 3, grade: 2.08, description: "Authoring Tools" },
                "STAT": { units: 3, grade: 1.84, description: "Statistics" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2021-002",
            name: "DARING, NURHANA",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Female",
            grades: {
                "ICT 1": { units: 3, grade: 2.23, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 2.02, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.78, description: "Troubleshooting Techniques" },
                "ICT 4": { units: 3, grade: 2.10, description: "Key Drawings" },
                "ICT 5": { units: 3, grade: 1.27, description: "2D Digital Animation" },
                "ICT 6": { units: 3, grade: 2.25, description: "Authoring Tools" },
                "STAT": { units: 3, grade: 1.86, description: "Statistics" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2021-003",
            name: "DIOG, PATRICE DIANNE",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Female",
            grades: {
                "ICT 1": { units: 3, grade: 2.36, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 2.09, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.81, description: "Troubleshooting Techniques" },
                "ICT 4": { units: 3, grade: 2.15, description: "Key Drawings" },
                "ICT 5": { units: 3, grade: 1.24, description: "2D Digital Animation" },
                "ICT 6": { units: 3, grade: 2.04, description: "Authoring Tools" },
                "STAT": { units: 3, grade: 1.84, description: "Statistics" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2021-004",
            name: "DIVINAGRACIA, SAMANTHA VIANCA MARIE",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Female",
            grades: {
                "ICT 1": { units: 3, grade: 2.52, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 2.14, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.81, description: "Troubleshooting Techniques" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2021-005",
            name: "ENVIDIADO, RHYZA MAE",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Female",
            grades: {
                "ICT 1": { units: 3, grade: 1.97, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 1.71, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.55, description: "Troubleshooting Techniques" },
                "ICT 4": { units: 3, grade: 2.18, description: "Key Drawings" },
                "ICT 5": { units: 3, grade: 1.13, description: "2D Digital Animation" },
                "ICT 6": { units: 3, grade: 1.78, description: "Authoring Tools" },
                "STAT": { units: 3, grade: 1.35, description: "Statistics" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2021-006",
            name: "FRANCISCO, ALWYN JAN",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Male",
            grades: {
                "ICT 1": { units: 3, grade: 2.50, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 1.87, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.59, description: "Troubleshooting Techniques" },
                "ICT 4": { units: 3, grade: 1.86, description: "Key Drawings" },
                "ICT 5": { units: 3, grade: 1.21, description: "2D Digital Animation" },
                "ICT 6": { units: 3, grade: 1.84, description: "Authoring Tools" },
                "STAT": { units: 3, grade: 2.10, description: "Statistics" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2021-007",
            name: "FRANCISCO, CHRISTOPER JOSH",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Male",
            grades: {
                "ICT 1": { units: 3, grade: 2.51, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 1.85, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.52, description: "Troubleshooting Techniques" },
                "ICT 4": { units: 3, grade: 2.07, description: "Key Drawings" },
                "ICT 5": { units: 3, grade: 1.00, description: "2D Digital Animation" },
                "ICT 6": { units: 3, grade: 1.46, description: "Authoring Tools" },
                "STAT": { units: 3, grade: 1.74, description: "Statistics" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2021-008",
            name: "ISMAEL, JOHAILA",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Female",
            grades: {
                "ICT 1": { units: 3, grade: 2.06, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 1.61, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.57, description: "Troubleshooting Techniques" },
                "ICT 4": { units: 3, grade: 2.21, description: "Key Drawings" },
                "ICT 5": { units: 3, grade: 1.00, description: "2D Digital Animation" },
                "ICT 6": { units: 3, grade: 1.71, description: "Authoring Tools" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2021-009",
            name: "PIOQUINTO, SHERRA",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Female",
            grades: {
                "ICT 1": { units: 3, grade: 1.69, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 1.73, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.49, description: "Troubleshooting Techniques" },
                "ICT 4": { units: 3, grade: 1.70, description: "Key Drawings" },
                "ICT 5": { units: 3, grade: 1.83, description: "2D Digital Animation" },
                "ICT 6": { units: 3, grade: 1.11, description: "Authoring Tools" },
                "STAT": { units: 3, grade: 1.73, description: "Statistics" },
                "RESEARCH 1": { units: 3, grade: 1.55, description: "Research in Information & Communication Technology 1" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        },
        {
            id: "2021-010",
            name: "RAMISO, KENNETH E.",
            course: "Bachelor of Technology and Livelihood Education Major in Information and Communication Technology",
            yearLevel: "Third Year",
            semester: "1st Semester",
            age: 21,
            sex: "Male",
            grades: {
                "ICT 1": { units: 3, grade: 2.28, description: "Drawing Tools and Animation" },
                "ICT 2": { units: 3, grade: 1.73, description: "Drawing Concepts and Strategies" },
                "ICT 3": { units: 3, grade: 1.86, description: "Troubleshooting Techniques" },
                "ICT 4": { units: 3, grade: 2.17, description: "Key Drawings" },
                "ICT 5": { units: 3, grade: 1.13, description: "2D Digital Animation" },
                "ICT 6": { units: 3, grade: 1.81, description: "Authoring Tools" },
                "STAT": { units: 3, grade: 1.99, description: "Statistics" }
            },
            gpa: null,
            status: null,
            academicHistory: []
        }
    ],

    // Academic standing rules
    academicRules: {
        passing: 2.50, // GPA must be 2.50 or below to pass (lower numbers are better grades)
        retention: 2.25, // GPA between 2.25-2.50 for retention consideration
        dismissal: 2.50, // GPA above 2.50 results in dismissal
        deansList: 1.80, // GPA must be 1.80 or below for Dean's List (excellent performance)
        gradeScale: {
            1.00: "Excellent",
            1.25: "Very Good",
            1.50: "Very Good",
            1.75: "Good",
            2.00: "Good",
            2.25: "Satisfactory",
            2.50: "Satisfactory", 
            2.75: "Fair",
            3.00: "Fair",
            3.25: "Poor",
            3.50: "Poor",
            3.75: "Very Poor",
            4.00: "Very Poor",
            5.00: "Failed"
        }
    },

    // User accounts for login
    users: [
        {
            id: "admin",
            username: "admin",
            password: "admin123",
            role: "admin",
            name: "System Administrator"
        },
        {
            id: "teacher1",
            username: "teacher",
            password: "teacher123",
            role: "teacher",
            name: "Prof. Smith"
        }
    ],

    // Available courses
    courses: [
        {
            code: "NGEC 1",
            name: "Understanding the Self",
            units: 3,
            description: "Understanding the Self"
        },
        {
            code: "NGEC 2",
            name: "Reading in Philippine History",
            units: 3,
            description: "Reading in Philippine History"
        },
        {
            code: "NGEC 4",
            name: "Mathematics in Modern World",
            units: 3,
            description: "Mathematics in Modern World"
        },
        {
            code: "NGEC 5",
            name: "Purposive Communication",
            units: 3,
            description: "Purposive Communication"
        },
        {
            code: "NGEC 6",
            name: "Arts Appreciation",
            units: 3,
            description: "Arts Appreciation"
        },
        {
            code: "NGEC 7",
            name: "Science, Technology and Society",
            units: 3,
            description: "Science, Technology and Society"
        },
        {
            code: "PED 1",
            name: "The Child and Adolescent Learner and Learning Principles",
            units: 3,
            description: "The Child and Adolescent Learner and Learning Principles"
        },
        {
            code: "TLE 1",
            name: "Entrepreneurship",
            units: 3,
            description: "Entrepreneurship"
        },
        {
            code: "PATHFIT 1",
            name: "Movement Contemporary Training",
            units: 2,
            description: "Movement Contemporary Training"
        },
        {
            code: "RIZAL",
            name: "Life and Works of Rizal",
            units: 3,
            description: "Life and Works of Rizal"
        },
        {
            code: "NSTP 1",
            name: "National Service Training Program",
            units: 3,
            description: "National Service Training Program"
        },
        {
            code: "PE 1",
            name: "Physical Fitness",
            units: 2,
            description: "Physical Fitness"
        }
    ],

    // Academic years
    academicYears: [
        "2021-2022",
        "2022-2023",
        "2023-2024",
        "2024-2025",
        "2025-2026"
    ]
};

// Utility functions for GPA calculation and academic standing
const utils = {
    // Calculate GPA for a student
    calculateGPA: function(student) {
        if (!student.grades || Object.keys(student.grades).length === 0) {
            return null;
        }

        let totalPoints = 0;
        let totalUnits = 0;

        for (const [subject, data] of Object.entries(student.grades)) {
            if (data.grade !== null && data.grade !== undefined) {
                totalPoints += data.grade * data.units;
                totalUnits += data.units;
            }
        }

        if (totalUnits === 0) {
            return null;
        }

        return Math.round((totalPoints / totalUnits) * 100) / 100;
    },

    // Determine academic standing based on GPA
    determineAcademicStanding: function(gpa) {
        if (gpa === null || gpa === undefined) {
            return null;
        }

        if (gpa <= database.academicRules.passing) {
            return "passed";
        } else if (gpa <= database.academicRules.retention) {
            return "retained";
        } else {
            return "dismissed";
        }
    },

    // Check if student qualifies for Dean's List
    isDeansList: function(gpa) {
        if (gpa === null || gpa === undefined) {
            return false;
        }
        return gpa <= database.academicRules.deansList;
    },

    // Filter students by academic year
    filterStudentsByYear: function(academicYear) {
        const yearMapping = {
            "2021-2022": "2021", 
            "2022-2023": "2022",
            "2023-2024": "2023",
            "2024-2025": "2024",
            "2025-2026": "2025"
        };
        
        const yearPrefix = yearMapping[academicYear];
        if (!yearPrefix) {
            return [];
        }
        
        return database.students.filter(student => student.id.startsWith(yearPrefix));
    },

    // Add academic record to student history
    addAcademicRecord: function(studentId, record) {
        const student = database.students.find(s => s.id === studentId);
        if (student) {
            if (!student.academicHistory) {
                student.academicHistory = [];
            }
            
            // Create a new academic record with current data
            const academicRecord = {
                id: Date.now(),
                timestamp: new Date().toISOString(),
                evaluator: record.username || record.name || 'Unknown',
                gpa: student.gpa,
                status: student.status,
                grades: { ...student.grades },
                notes: 'Grade evaluation updated'
            };
            
            student.academicHistory.push(academicRecord);
            return true; // Return true to indicate success
        }
        return false; // Return false if student not found
    },

    // Get academic history for a student
    getAcademicHistory: function(studentId) {
        const student = database.students.find(s => s.id === studentId);
        return student ? student.academicHistory || [] : [];
    },

    // Get status badge HTML for display
    getStatusBadge: function(status) {
        if (!status) return '<span class="badge badge-secondary">Pending</span>';
        
        switch(status.toLowerCase()) {
            case 'passed':
                return '<span class="badge badge-success">PASSED</span>';
            case 'retained':
                return '<span class="badge badge-warning">RETAINED</span>';
            case 'dismissed':
                return '<span class="badge badge-danger">DISMISSED</span>';
            default:
                return '<span class="badge badge-secondary">' + status.toUpperCase() + '</span>';
        }
    },

    // Get Dean's List badge HTML for display
    getDeansListBadge: function(gpa) {
        if (this.isDeansList(gpa)) {
            return '<span class="badge badge-gold">DEAN\'S LIST</span>';
        }
        return '<span class="badge badge-secondary">-</span>';
    },

    // Determine status (alias for determineAcademicStanding)
    determineStatus: function(gpa) {
        return this.determineAcademicStanding(gpa);
    },

    // Get status information for display
    getStatusInfo: function(status) {
        if (!status) return { 
            text: 'Pending', 
            class: 'secondary',
            background: '#f8f9fa',
            color: '#6c757d'
        };
        
        switch(status.toLowerCase()) {
            case 'passed':
                return { 
                    text: 'PASSED', 
                    class: 'success',
                    background: '#d4edda',
                    color: '#155724'
                };
            case 'retained':
                return { 
                    text: 'RETAINED', 
                    class: 'warning',
                    background: '#fff3cd',
                    color: '#856404'
                };
            case 'dismissed':
                return { 
                    text: 'DISMISSED', 
                    class: 'danger',
                    background: '#f8d7da',
                    color: '#721c24'
                };
            default:
                return { 
                    text: status.toUpperCase(), 
                    class: 'secondary',
                    background: '#e2e3e5',
                    color: '#383d41'
                };
        }
    }
};
