'use client';

import React, { useState, ChangeEvent, useRef } from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Slider from '@mui/material/Slider';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { SelectChangeEvent } from '@mui/material/Select';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import OutputGraph from './OutputGraph';
import { useMediaQuery } from '@mui/material';
import { averageSalary, courses } from './constant';
import toast from 'react-hot-toast';

const theme = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {},
    },
  },
});

interface Education {
  level: string;
  marks: string;
}

interface Certification {
  certificationName: string;
  grade: string;
}
interface SalaryData {
  entry_level_salary: string; // Salary range in the format "min - max"
}

const educationLevels = [
  { label: "10th Grade", value: "10th Grade" },
  { label: "12th Grade", value: "12th Grade" },
  { label: "Graduate", value: "Graduate" },
  { label: "Master's", value: "Master's" },
  { label: "PhD", value: "PhD" }
];

const InputValue = () => {
  const outputGraphRef = useRef<HTMLDivElement | null>(null);
  const countryList = Object.keys(averageSalary);
  const isMobile = useMediaQuery('(max-width:600px)');
  const [educations, setEducations] = useState<Education[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([{ certificationName: '', grade: '' }]);
  const [prevEducation, setPrevEducation] = useState('');
  const [prevEducationMarks, setPrevEducationMarks] = useState('');
  const [currentEducation, setCurrentEducation] = useState('');
  const [currentMarks, setCurrentMarks] = useState('');
  const [careerBranch, setCareerBranch] = useState('');
  const [collegeRanking, setCollegeRanking] = useState('');
  const [courseDuration, setCourseDuration] = useState('');
  const [result, setResult] = useState<null | any>(null);
  const [country, setCountry] = useState('');

  const handlePrevEducationChange = (event: SelectChangeEvent) => {
    setPrevEducation(event.target.value as string);
  };

  const handlePrevEducationMarksChange = (event: ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;
    if (/^\d*\.?\d*$/.test(inputValue)) {
      const numericValue = parseFloat(inputValue);
       if (inputValue === '') {
        setPrevEducationMarks(''); 
      } else if (numericValue < 0) {
        setPrevEducationMarks('0');
      } else if (numericValue > 100) {
        setPrevEducationMarks('100');
      } else {
        setPrevEducationMarks(inputValue); 
      }
    }
  };
  


  const handleCountryChange = (event: SelectChangeEvent) => {
    setCountry(event.target.value);
  };

  const handleCurrentEducationChange = (event: SelectChangeEvent) => {
    setCurrentEducation(event.target.value as string);
  };

  const handleCurrentMarksChange = (event: ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;
    if (/^\d*\.?\d*$/.test(inputValue)) {
      const numericValue = parseFloat(inputValue);
      if (inputValue === '') {
        setCurrentMarks(''); 
      } else if (numericValue < 0) {
        setCurrentMarks('0'); 
      } else if (numericValue > 100) {
        setCurrentMarks('100'); 
      } else {
        setCurrentMarks(inputValue); 
      }
    }
  };

  const handleCareerBranchChange = (event: SelectChangeEvent) => {
    setCareerBranch(event.target.value as string);
  };

  const handleCollegeRankingChange = (event: SelectChangeEvent) => {
    setCollegeRanking(event.target.value as string);
  };

  const handleCourseDurationChange = (event: SelectChangeEvent) => {
    setCourseDuration(event.target.value as string);
  };

  const addEducation = () => {
    setEducations([...educations, { level: '', marks: '' }]);
  };
  const addCertification = () => {
    setCertifications([...certifications, { certificationName: '', grade: '' }]);
  };


  const handleEducationChange = (index: number, field: keyof Education, value: string) => {
    const updatedEducations = educations.map((education, i) => {
      if (i === index) {
        return { ...education, [field]: value };
      }
      return education;
    });
    setEducations(updatedEducations);
  };

  const handleCertificationChange = (index: number, field: keyof Certification, value: string) => {
    const newCertifications = [...certifications];
    newCertifications[index][field] = value;
    setCertifications(newCertifications);
  };



  // Function to calculate education score
  const calculateScoreFromMarks = (marks: number): number => {
    if (marks >= 90) return 10;
    if (marks >= 80) return 9;
    if (marks >= 70) return 8;
    if (marks >= 60) return 7;
    if (marks >= 50) return 6;
    if (marks >= 40) return 5;
    if (marks >= 30) return 4;
    if (marks >= 20) return 3;
    if (marks >= 10) return 2;
    return 1; // Below 10 gets 1 point
  };

  // Function to calculate score from grade
  const calculateScoreFromGrade = (grade: string): number => {
    switch (grade) {
      case 'A':
        return 10;
      case 'B':
        return 8;
      case 'C':
        return 6;
      case 'D':
        return 4;
      default:
        return 2; // Assuming ungraded or lower grades get 2 points
    }
  };


  const calculateTotalScores = (educations: Education[], certifications: Certification[]) => {
    let totalEducationScore = 0;
    let totalCertificateScore = 0;

    // Calculate score for previous education (first entry)

    // Calculate score for previous education (first entry)
    if (currentEducation === 'PhD' || currentEducation === "Master's") {
      totalEducationScore += calculateScoreFromMarks(Number(currentMarks)) * 1.0;
    } else if (currentEducation === 'Graduate') {
      totalEducationScore += calculateScoreFromMarks(Number(currentMarks)) * 0.5;
    } else {
      totalEducationScore += calculateScoreFromMarks(Number(currentMarks)) * 0.3;
    }

    if (prevEducation === 'PhD' || prevEducation === "Master's") {
      totalEducationScore += calculateScoreFromMarks(Number(prevEducationMarks)) * 1.0;
    } else if (prevEducation === 'Graduate') {
      totalEducationScore += calculateScoreFromMarks(Number(prevEducationMarks)) * 0.5;
    } else {
      totalEducationScore += calculateScoreFromMarks(Number(prevEducationMarks)) * 0.3;
    }
    // Calculate score for additional education
    for (let i = 1; i < educations.length; i++) {
      totalEducationScore += calculateScoreFromMarks(Number(educations[i].marks));
    }

    // Calculate scores for certifications
    totalCertificateScore = certifications.reduce((total, cert) => {
      return total + calculateScoreFromGrade(cert.grade);
    }, 0);

    // Average certificate score if there are multiple certificates
    if (certifications.length > 0) {
      totalCertificateScore /= certifications.length;
    }

    return {
      totalEducationScore: Math.min(Math.max(totalEducationScore, 0), 10), // Clamp to 0-10
      totalCertificateScore: Math.min(Math.max(totalCertificateScore, 0), 10), // Clamp to 0-10
    };
  };

  // Example salary calculation function
  const calculateSalary = (country: string, branch: string, educationLevel: string, ranking: string) => {
    // Get salary from averageSalary based on selected parameters
    const salaryData = averageSalary[country]?.[branch]?.[educationLevel]?.[ranking] as SalaryData | undefined;
    if (!salaryData) return { finalSalary: 0 };

    // Assuming salary is in range format "min - max"
    const [minSalary, maxSalary] = salaryData.entry_level_salary.split(' - ').map((s: any) => parseInt(s.replace('₹', '').replace(/,/g, ''), 10));
    return { finalSalary: (minSalary + maxSalary) / 2 }; // Average salary for simplicity
  };

  // Handler for calculating the final salary
  const handleCalculate = () => {
    if (!country || !careerBranch) {
      toast.error('Country and  Career Branch is required', {
        style: {
          marginTop: '80px'
        }
      })
      return
    }
    const { totalEducationScore, totalCertificateScore } = calculateTotalScores(educations, certifications);
    const result = calculateSalary(country || 'India', careerBranch || 'Others', currentEducation || prevEducation || '10th Grade', collegeRanking || 'Others');

    const initialFinalSalary = result.finalSalary * ((totalEducationScore / 10) + (totalCertificateScore / 10));
    const salaryProjection = [];

    let currentYear = new Date().getFullYear();
    let projectedSalary = initialFinalSalary;
    salaryProjection.push({
      year: currentYear,
      salary: 0,
    });
    // Generate 10-year projection
    for (let i = 1; i < 10; i++) {
      // Increase salary by a random percentage between 5% and 15%
      const increasePercentage = Math.random() * (15 - 5) + 5;
      projectedSalary += projectedSalary * (increasePercentage / 100);

      salaryProjection.push({
        year: currentYear + i,
        salary: projectedSalary.toFixed(2),
      });
    }
    if (outputGraphRef.current) {
      outputGraphRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    setResult({ yearWiseData: salaryProjection, country });
  };
  return (
    <div className='mt-10'>
      <div className='flex flex-col lg:flex-row justify-center gap-0 lg:gap-8'>
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
          <InputLabel id="select-current-education-label">Select Current Education</InputLabel>
          <Select
            labelId="select-current-education-label"
            value={currentEducation}
            onChange={handleCurrentEducationChange}
            label="Select Current Education"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          >
            <MenuItem disabled value="">
              <em>None</em>
            </MenuItem>
            {educationLevels.map((level) => (
              <MenuItem key={level.value} value={level.value}>
                {level.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
          <TextField
            id="current-marks"
            value={currentMarks}
            type='number'
            onChange={handleCurrentMarksChange}
            label="Enter Current Marks (%)"
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          />
        </FormControl>
      </div>
      <div className='flex flex-col lg:flex-row justify-center gap-0 lg:gap-8'>
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
          <InputLabel id={`select-prev-education-label`}>Select Prev Education</InputLabel>
          <Select
            labelId={`select-prev-education-label`}
            value={prevEducation}
            onChange={handlePrevEducationChange}
            label="Select Prev Education"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          >
            <MenuItem disabled value="">
              <em>None</em>
            </MenuItem>
            {educationLevels.map((level) => (
              <MenuItem key={level.value} value={level.value}>
                {level.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
        <TextField
  id="prev-education-marks"
  value={prevEducationMarks}
  type="number"
  onChange={handlePrevEducationMarksChange}
  label="Enter Prev Education Marks (%)"
  variant="outlined"
  inputProps={{
    min: 0, // Minimum value
    max: 100, // Maximum value
    step: 0.1, // Optional: Allow fractional inputs
  }}
  sx={{
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#4479CE",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#4479CE",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "#4479CE",
    },
    "& .MuiSelect-icon": {
      color: "#4479CE",
    },
  }}
/>

        </FormControl>
      </div>
      <div className='flex flex-col lg:flex-row justify-center gap-0 lg:gap-8 '>
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
          <InputLabel id="select-career-branch-label">Select Career Branch</InputLabel>
          <Select
            labelId="select-career-branch-label"
            value={careerBranch}
            onChange={handleCareerBranchChange}
            label="Select Career Branch"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          >
            <MenuItem disabled value="">
              <em>None</em>
            </MenuItem>
            {courses.map((ele) => (
              <MenuItem key={ele} value={ele}>
                {ele}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
          <InputLabel id="select-ranking-label">Select College Ranking</InputLabel>
          <Select
            labelId="select-ranking-label"
            value={collegeRanking}
            onChange={handleCollegeRankingChange}
            label="Select College Ranking"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          >
            <MenuItem disabled value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value="Top 10">Top 10</MenuItem>
            <MenuItem value="Top 50">Top 50</MenuItem>
            <MenuItem value="Top 100">Top 100</MenuItem>
            <MenuItem value="Top 200">Top 200</MenuItem>
            <MenuItem value="Others">Others</MenuItem>

          </Select>
        </FormControl>
      </div>

      <div className='flex flex-col lg:flex-row justify-center gap-0 lg:gap-8 '>
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
          <InputLabel id="select-duration-label">Select Course Duration</InputLabel>
          <Select
            labelId="select-duration-label"
            value={courseDuration}
            onChange={handleCourseDurationChange}
            label="Select Course Duration"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          >
            <MenuItem disabled value="">
              <em>None</em>
            </MenuItem>
            {[...Array(10)].map((_, i) => (
              <MenuItem key={i} value={i + 1}>{i + 1} Year</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
          <InputLabel id="select-country-label">Select Country</InputLabel>
          <Select
            labelId="select-country-label"
            value={country}
            onChange={handleCountryChange}
            label="Select Country"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          >
            <MenuItem disabled value="">
              <em>None</em>
            </MenuItem>
            {countryList.map((countryName) => (
              <MenuItem key={countryName} value={countryName}>
                {countryName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      {certifications.map((cert, index) => (
        <div className='flex flex-col lg:flex-row justify-center gap-0 lg:gap-8' key={index}>
          <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
            <TextField
              label="Certification Name"
              value={cert.certificationName}
              onChange={(e) => handleCertificationChange(index, 'certificationName', e.target.value)}
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "& .MuiSelect-icon": {
                  color: "#4479CE",
                },
              }}
            />
          </FormControl>
          <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
            <InputLabel id={`prev-education-marks-label-${index}`}>Select Certificate Grade</InputLabel>
            <Select
              labelId={`prev-education-marks-label-${index}`}
              id={`prev-education-marks-${index}`}
              value={cert.grade}
              onChange={(e: SelectChangeEvent) => handleCertificationChange(index, 'grade', e.target.value)}
              variant="outlined"
              label="Select Certificate Grade"
              sx={{
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "& .MuiSelect-icon": {
                  color: "#4479CE",
                },
              }}
            >
              {/* Define the grade options here */}
              <MenuItem value="A">A</MenuItem>
              <MenuItem value="A+">A+</MenuItem>
              <MenuItem value="B">B</MenuItem>
              <MenuItem value="B+">B+</MenuItem>
              <MenuItem value="C">C</MenuItem>
              <MenuItem value="C+">C+</MenuItem>
            </Select>
          </FormControl>
        </div>
      ))}
      {educations.map((education, index) => (
        <div className='flex flex-col lg:flex-row justify-center gap-0 lg:gap-8' key={index}>
          <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
            <InputLabel id={`select-prev-education-label-${index}`}>Select Additional Education</InputLabel>
            <Select
              labelId={`select-prev-education-label-${index}`}
              value={education.level}
              onChange={(e) => handleEducationChange(index, 'level', e.target.value)}
              label="Select Additional Education"
              sx={{
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "& .MuiSelect-icon": {
                  color: "#4479CE",
                },
              }}
            >
              <MenuItem disabled value="">
                <em>None</em>
              </MenuItem>
              {educationLevels.map((level) => (
                <MenuItem key={level.value} value={level.value}>
                  {level.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418 }}>
            <TextField
              id={`prev-education-marks-${index}`}
              value={education.marks}
              type='number'
              onChange={(e) => handleEducationChange(index, 'marks', e.target.value)}
              label="Enter Additional Education Marks (%)"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4479CE",
                },
                "& .MuiSelect-icon": {
                  color: "#4479CE",
                },
              }}
            />
          </FormControl>
        </div>
      ))}
      <div className='flex flex-col lg:flex-row justify-center gap-0 lg:gap-12 pt-4 px-2'>
        <button
          className=" border-gradient p-2 lg:w-[418px] h-[58px] w-full rounded-10 mt-1.5 text-white font-bold"
          onClick={addEducation}
        >
          <div className='text-gradient font-bold'>
            + Add Additional Education
          </div>
        </button>
        <button
          className=" border-gradient p-2 lg:w-[418px] h-[58px] w-full rounded-10 mt-1.5 text-white font-bold"
          onClick={addCertification}
        >
          <div className='text-gradient font-bold'>
            + Add Additional Certification
          </div>
        </button>
      </div>
      <div className='flex flex-col lg:flex-row justify-center gap-0 lg:gap-4 pt-10 px-2'>
        <button
          className="shin bg-custom-effect p-2 lg:w-[440px] h-[58px] w-full rounded-10 mt-1.5 text-white font-bold"
          onClick={handleCalculate}
        >
          Get Salary Estimate
        </button>
      </div>

      <div ref={outputGraphRef}>
        <OutputGraph data={result} />
      </div>
    </div>
  );
};

export default InputValue;
