export const GpaData = {
    "Assumptions": [
        {
            "title": "Does Epicred provide financing?",
            "description": "Yes, Epicred is a RBI licensed NBFC (Non-Banking Financial Company)"
        },
        {
            "title": "What is the cancellation / refund policy?",
            "description": "Donec placerat, lectus sed mattis semper, neque lectus feugiat lectus, varius pulvinar diam eros in elit. Pellentesque convallis laoreet laoreet."
        },
        {
            "title": "When should I apply for a loan on Epicred?",
            "description": "Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit amet egestas eros, vitae egestas augue. Duis vel est augue."
        },
        {
            "title": "Personal data",
            "description": "Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit amet egestas eros, vitae egestas augue. Duis vel est augue."
        },
        {
            "title": "How Epicred makes profit?",
            "description": "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
        }
    ],
    "Benefit": [
        {
            "title": "Enrollment",
            "description": "Information about student enrollment procedures and requirements."
        },
        {
            "title": "Financial Aid",
            "description": "Details on scholarships, grants, and other financial aid options available to students."
        }
    ],
    "Limitations": [
        {
            "title": "Loan Application",
            "description": "Steps and requirements for applying for a student loan."
        },
        {
            "title": "Repayment Plans",
            "description": "Information on different repayment plans available for student loans."
        }
    ],
    "UseCase": [
        {
            "title": "Customer Support",
            "description": "How to contact customer support and what services are available."
        },
        {
            "title": "Technical Support",
            "description": "Help with technical issues and troubleshooting."
        }
    ],
    "Other": [
        {
            "title": "Feedback",
            "description": "How to provide feedback and suggestions."
        },
        {
            "title": "Policies",
            "description": "Overview of company policies and procedures."
        }
    ]
};
export const headers = [
    { label: "S.no", field: "sno" },
    { label: "Courses", field: "subject", placeholder: "Enter subject" },
    { label: "Credits", field: "credits", placeholder: "Enter credits" },
    { label: "Grades", field: "grade", placeholder: "Enter grade" },
];

export const initialData = [{ subject: "", credits: "", grade: "A+" }];
export const rows = [
    {
        subject: "Mathematics",
        credits: "5.0",
        grade: "A",
    },
    {
        subject: "Science",
        credits: "4.0",
        grade: "B+",
    },
    {
        subject: "Literature",
        credits: "3.5",
        grade: "A-",
    },
    {
        subject: "History",
        credits: "3.0",
        grade: "B",
    },
    {
        subject: "Geography",
        credits: "4.0",
        grade: "C+",
    },
    {
        subject: "Physics",
        credits: "2.5",
        grade: "B-",
    },
    {
        subject: "Chemistry",
        credits: "3.5",
        grade: "A+",
    },
    {
        subject: "Biology",
        credits: "4.0",
        grade: "A",
    },
    {
        subject: "Computer Science",
        credits: "4.5",
        grade: "A",
    },
];
export const rows2 = [
    {
        subject: "Algebra",
        credits: "5.0",
        grade: "A",
    },
    {
        subject: "Physics",
        credits: "4.0",
        grade: "B+",
    },
    {
        subject: "Literature",
        credits: "3.5",
        grade: "A-",
    },
    {
        subject: "World History",
        credits: "3.0",
        grade: "B",
    },
    {
        subject: "Cultural Geography",
        credits: "4.0",
        grade: "C+",
    },
    {
        subject: "Astrophysics",
        credits: "2.5",
        grade: "B-",
    },
    {
        subject: "Organic Chemistry",
        credits: "3.5",
        grade: "A+",
    },
    {
        subject: "Anatomy",
        credits: "4.0",
        grade: "A",
    },
    {
        subject: "Computer Engineering",
        credits: "4.5",
        grade: "A",
    },
];

export const fourGradingTable = {
    headers: [
        { label: "Grade", align: "left" },
        { label: "Scale", align: "right" },
        { label: "Description", align: "right" }
    ],
    data: [
        { grade: "A+", scale: 4.0, description: "Excellent" },
        { grade: "A", scale: 4.0, description: "Excellent" },
        { grade: "A-", scale: 3.7, description: "Average" },
        { grade: "AB", scale: 3.5, description: "Below Average" },
        { grade: "B+", scale: 3.3, description: "Good" },
        { grade: "B", scale: 3.0, description: "Good" },
        { grade: "B-", scale: 2.7, description: "Good" },
        { grade: "BC", scale: 2.5, description: "Average" },
        { grade: "C+", scale: 2.3, description: "Average" },
        { grade: "C", scale: 2.0, description: "Average" },
        { grade: "C-", scale: 1.7, description: "Below Average" },
        { grade: "CD", scale: 1.5, description: "Below Average" },
        { grade: "D+", scale: 1.3, description: "Below Average" },
        { grade: "D", scale: 1.0, description: "Poor" },
        { grade: "D-", scale: 0.7, description: "Fail" },
        { grade: "F", scale: 0.0, description: "Fail" }
    ]
};

export const cgpaToGpaTable = {
    headers: [
        { label: "CGPA", align: "left" },
        { label: "GPA Equivalent", align: "right" },
        { label: "Description", align: "right" }
    ],
    data: [
        { grade: "9.5 - 10.0", scale: 4.0, description: "Excellent" },
        { grade: "9.0 - 9.4", scale: 3.8, description: "Very Good" },
        { grade: "8.5 - 8.9", scale: 3.6, description: "Good" },
        { grade: "8.0 - 8.4", scale: 3.4, description: "Above Average" },
        { grade: "7.5 - 7.9", scale: 3.2, description: "Average" },
        { grade: "7.0 - 7.4", scale: 3.0, description: "Satisfactory" },
        { grade: "6.5 - 6.9", scale: 2.8, description: "Below Average" },
        { grade: "6.0 - 6.4", scale: 2.6, description: "Poor" },
        { grade: "5.5 - 5.9", scale: 2.4, description: "Very Poor" },
        { grade: "5.0 - 5.4", scale: 2.2, description: "Extremely Poor" },
        { grade: "Below 5.0", scale: 2.0, description: "Fail" }
    ]
};

export const percentageToGpaTable = {
    headers: [
        { label: "Percentage", align: "left" },
        { label: "GPA Equivalent", align: "right" },
        { label: "Description", align: "right" }
    ],
    data: [
        { grade: "95 - 100%", scale: 4.0, description: "Excellent" },
        { grade: "90 - 94%", scale: 3.8, description: "Very Good" },
        { grade: "85 - 89%", scale: 3.6, description: "Good" },
        { grade: "80 - 84%", scale: 3.4, description: "Above Average" },
        { grade: "75 - 79%", scale: 3.2, description: "Average" },
        { grade: "70 - 74%", scale: 3.0, description: "Satisfactory" },
        { grade: "65 - 69%", scale: 2.8, description: "Below Average" },
        { grade: "60 - 64%", scale: 2.6, description: "Poor" },
        { grade: "55 - 59%", scale: 2.4, description: "Very Poor" },
        { grade: "50 - 54%", scale: 2.2, description: "Extremely Poor" },
        { grade: "Below 50%", scale: 2.0, description: "Fail" }
    ]
};