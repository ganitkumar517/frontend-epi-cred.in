'use client';
import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import TrashIcon from '@mui/icons-material/Delete';
import GradeTable from './GradeTable';
import { headers, initialData } from './gapConstant';
import Edialog from './Edialog';

interface Course {
    [key: string]: string | number;
    credits: string;
    grade: string;
}

interface Semester {
    id: number;
    data: Course[];
}

interface EaccordionProps {
    title: string;
    children: React.ReactNode;
    index: number;
}

const Eaccordion: React.FC<EaccordionProps> = ({ title, children, index }) => {
    const [expanded, setExpanded] = useState<string | false>(false);
    const [semesters, setSemesters] = useState<Semester[]>([{ id: 1, data: initialData }]);
    const [gpa, setGpa] = useState<string | null>(null);

    const addSemester = () => {
        if (semesters.length >= 12) {
            return;
        }
        const newSemester: Semester = { id: semesters.length + 1, data: initialData };
        setSemesters((prev) => [...prev, newSemester]);
    };

    const updateSemesterData = (id: number, newData: Course[]) => {
        const formattedData = newData.map((course) => ({
            credits: course.credits,
            grade: course.grade,
        }));
        const updatedSemesters = semesters.map((semester) =>
            semester.id === id ? { ...semester, data: formattedData } : semester
        );
        setSemesters(updatedSemesters);
    };

    const deleteSemester = (semesterIndex: number) => {
        if (semesters.length === 1) {
            const updatedSemesters = [{ id: 1, data: initialData }];
            setSemesters(updatedSemesters);
        } else {
            const updatedSemesters = semesters.filter((_, index) => index !== semesterIndex);
            setSemesters(updatedSemesters);
        }
    };

    const clearGrades = () => {
        const clearedSemesters = semesters.map((semester) => ({
            ...semester,
            data: semester.data.map((course) => ({
                credits: '',
                grade: '',
            })),
        }));
        setSemesters(clearedSemesters);
    };

    const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
        setExpanded(isExpanded ? panel : false);
    };

    const gradeToPoints = (grade: string): number => {
        const gradeMap: { [key: string]: number } = {
            'A+': 4.0,
            'A': 4.0,
            'A-': 3.7,
            'AB': 3.5,
            'B+': 3.3,
            'B': 3.0,
            'B-': 2.7,
            'BC': 2.5,
            'C+': 2.3,
            'C': 2.0,
            'C-': 1.7,
            'CD': 1.5,
            'D+': 1.3,
            'D': 1.0,
            'D-': 0.7,
            'F': 0.0,
        };
        return gradeMap[grade.toUpperCase()] || 0;
    };


    const calculateGPA = () => {
        let totalCredits = 0;
        let totalGradePoints = 0;

        semesters.forEach((semester) => {
            semester.data.forEach((course) => {
                const { credits, grade } = course;
                const courseCredits = parseFloat(credits);

                if (!isNaN(courseCredits) && courseCredits > 0 && grade) {
                    const gradePoints = gradeToPoints(grade);
                    totalCredits += courseCredits;
                    totalGradePoints += gradePoints * courseCredits;
                }
            });
        });

        if (totalCredits === 0) {
            setGpa(null);
        } else {
            const gpaValue = totalGradePoints / totalCredits;
            setGpa(gpaValue.toFixed(2)); // Store GPA as a string with two decimal places
        }
    };
    const isAllowedCalculate = semesters.every(semester =>
        semester.data.every(course => course.credits && course.grade)
    );

    return (
        <div className='flex flex-col gap-2'>
            {semesters.map((semester, idx) => (
                <Accordion
                    key={semester.id}
                    expanded={expanded === `panel${idx + 1}`}
                    className='border-gradient  bg-[#FFFFFF]'
                    onChange={handleChange(`panel${idx + 1}`)}
                >
                    <AccordionSummary
                        aria-controls={`panel${idx + 1}bh-content`}
                        id={`panel${idx + 1}bh-header`}
                        sx={{ backgroundColor: '#FFFFFF', borderRadius: '10px' }}
                    >
                        <Typography sx={{ flexShrink: 0, fontWeight: 700 }} className='font-extrabold !font-sarabun'>
                            {`Semester ${idx + 1}`}
                        </Typography>
                        <div
                            onClick={(event) => {
                                event.stopPropagation();
                                deleteSemester(idx);
                            }}
                            className={`${semesters.length === 1 ? 'cursor-not-allowed' : ''}`}
                        >
                            <TrashIcon sx={{ color: 'grey', position: 'absolute', right: 15 }} />
                        </div>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography className='w-[720px] '>
                            <GradeTable
                                headers={headers}
                                initialData={semester.data.map(course => ({ credits: course.credits, grade: course.grade }))}
                                onTableDataChange={(newData) => updateSemesterData(semester.id, newData as Course[])}
                                semesterId={semester.id}
                            />
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            ))}

            <button
                onClick={addSemester}
                disabled={semesters.length >= 12}
                className={`flex justify-center items-center border border-gradient w-full p-3 rounded-[5px]${semesters.length >= 12 ? 'bg-gray-400 cursor-not-allowed' : ' '
                    } mt-4 font-semibold text-[#3A3A3A]`}
            >
                <AddIcon /> Add Semester
            </button>
            <div className='flex flex-col sm:flex-row justify-center sm:justify-between'>
                <Edialog value={gpa !== null ? parseFloat(gpa) : 0}>
                    <button
                        className={`w-full sm:w-[200px] p-3 rounded-[5px] mt-4 sm:mt-0 font-semibold shin bg-custom-effect   mr-8 text-white  wow animate__animated animate__fadeInUp hover:scale-105 transition-custom ${isAllowedCalculate || !semesters[0].data[0].credits ? "cursor-not-allowed" : ""}`}
                        onClick={calculateGPA}
                        disabled={isAllowedCalculate || !semesters[0].data[0].credits}
                    >
                        Calculate GPA
                    </button>
                </Edialog>
                <button className='border-gradient w-full  sm:w-[200px] p-3 rounded-[5px] mt-4 sm:mt-0 font-semibold  '
                    onClick={clearGrades}>
                    Clear Grades
                </button>
            </div>
        </div>
    );
};

export default Eaccordion;