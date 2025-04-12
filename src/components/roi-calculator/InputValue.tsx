"use client";

import React, { ChangeEvent, useRef, useState } from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import Slider from "@mui/material/Slider";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import { SelectChangeEvent } from "@mui/material/Select";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import OutputGraph from "./OutputGraph";
import { useMediaQuery } from "@mui/material";
import { averageSalary, courses, partTimeEarning } from "./constant";
import toast from "react-hot-toast";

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

const marks = [
  {
    value: 1000000,
    label: "",
  },
  {
    value: 3000000,
    label: "",
  },
  {
    value: 5000000,
    label: "",
  },
  {
    value: 8000000,
    label: "",
  },
  {
    value: 10000000,
    label: "",
  },
  {
    value: 12000000,
    label: "",
  },
  {
    value: 15000000,
    label: "",
  },
  {
    value: 18000000,
    label: "",
  },
];

const educationLevels = [
  { label: "10th Grade", value: "10th Grade" },
  { label: "12th Grade", value: "12th Grade" },
  { label: "Graduate", value: "Graduate" },
  { label: "Master's", value: "Master's" },
  { label: "PhD", value: "PhD" },
];
const InputValue = () => {
  const outputGraphRef = useRef<HTMLDivElement | null>(null);
  const countryList = Object.keys(averageSalary);
  const [courseDuration, setCourseDuration] = React.useState<
    number | undefined
  >();
  const [loanAmount, setLoanAmount] = React.useState<number>(100000);
  const [selfFunded, setSelfFunded] = React.useState<number>(100000);
  const [ScholarshipAmount, setScholarshipAmount] =
    React.useState<number>(1000000);
  const [educations, setEducations] = useState<Education[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [interestRate, setInterestRate] = React.useState<number>(8);
  const [course, setCourse] = useState("");
  const [ranking, setRanking] = useState("");
  const [country, setCountry] = useState("");
  const [prevEducation, setPrevEducation] = useState("");
  const [prevEducationMarks, setPrevEducationMarks] = useState("");
  const [currentEducation, setCurrentEducation] = useState("");
  const [currentMarks, setCurrentMarks] = useState("");
  const [loanPeriod, setLoanPeriod] = React.useState<number | undefined>(24);
  const [partTimeJob, setPartTimeJob] = useState("");
  const isMobile = useMediaQuery("(max-width:600px)");
  const [result, setResult] = useState<null | any>(null);

  const handlePrevEducationChange = (event: SelectChangeEvent) => {
    setPrevEducation(event.target.value as string);
  };

  const handlePrevEducationMarksChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setPrevEducationMarks(event.target.value);
  };

  const handleCurrentEducationChange = (event: SelectChangeEvent) => {
    setCurrentEducation(event.target.value as string);
  };

  const handleCurrentMarksChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCurrentMarks(event.target.value);
  };

  const loanPeriodHandleSliderChange = (
    event: Event,
    newValue: number | number[]
  ) => {
    setLoanPeriod(newValue as number);
  };

  const loanPeriodHandleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const inputValue = Number(event.target.value);
  
    // Enforce min and max values
    if (inputValue < 0) {
      setLoanPeriod(0); // Set to minimum value
    } else if (inputValue > 180) {
      setLoanPeriod(180); // Set to maximum value
    } else {
      setLoanPeriod(inputValue);
    }
  };
   

  const handlePartTime = (event: SelectChangeEvent) => {
    setPartTimeJob(event.target.value as string);
  };

  const handleCourseChange = (event: SelectChangeEvent) => {
    setCourse(event.target.value as string);
  };

  const handleRankingChange = (event: SelectChangeEvent) => {
    setRanking(event.target.value as string);
  };

  const handleCountryChange = (event: SelectChangeEvent) => {
    setCountry(event.target.value as string);
  };

  const handleCourseDurationChange = (event: SelectChangeEvent) => {
    setCourseDuration(Number(event.target.value));
  };

  const scholarshipAmountHandleSliderChange = (
    event: Event,
    newValue: number | number[]
  ) => {
    setScholarshipAmount(newValue as number);
  };

  const scholarshipAmountHandleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const inputValue = Number(event.target.value)
    if (inputValue < 0) {
      setScholarshipAmount(0); // Set to minimum value
    } else if (inputValue > 2000000) {
      setScholarshipAmount(2000000); // Set to maximum value
    } else {
      setScholarshipAmount(inputValue);
    }
  };
    

  const selfFundedHandleSliderChange = (
    event: Event,
    newValue: number | number[]
  ) => {
    setSelfFunded(newValue as number);
  };

  const selfFundedHandleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const inputValue = Number(event.target.value)
    if (inputValue < 0) {
      setSelfFunded(0); // Set to minimum value
    } else if (inputValue > 2000000) {
      setSelfFunded(2000000); // Set to maximum value
    } else {
      setSelfFunded(inputValue);
    }
  };
   

  const amounthandleSliderChange = (
    event: Event,
    newValue: number | number[]
  ) => {
    setLoanAmount(newValue as number);
  };

  const amounthandleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const inputValue = Number(event.target.value);

    // Enforce min and max values
    if (inputValue < 0) {
      setLoanAmount(0); // Set to minimum value
    } else if (inputValue > 2000000) {
      setLoanAmount(2000000); // Set to maximum value
    } else {
      setLoanAmount(inputValue);
    }
  };

  const ratehandleSliderChange = (
    event: Event,
    newValue: number | number[]
  ) => {
    setInterestRate(newValue as number);
  };

  const ratehandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = Number(event.target.value);
  
    // Enforce min and max values
    if (inputValue < 0) {
      setInterestRate(0); // Set to minimum value
    } else if (inputValue > 20) {
      setInterestRate(20); // Set to maximum value
    } else {
      setInterestRate(inputValue);
    }
  };

  const addEducation = () => {
    setEducations([...educations, { level: "", marks: "" }]);
  };
  const addCertification = () => {
    setCertifications([
      ...certifications,
      { certificationName: "", grade: "" },
    ]);
  };
  const handleEducationChange = (
    index: number,
    field: keyof Education,
    value: string
  ) => {
    const updatedEducations = educations.map((education, i) => {
      if (i === index) {
        return { ...education, [field]: value };
      }
      return education;
    });
    setEducations(updatedEducations);
  };

  const handleCertificationChange = (
    index: number,
    field: keyof Certification,
    value: string
  ) => {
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
      case "A":
        return 10;
      case "B":
        return 8;
      case "C":
        return 6;
      case "D":
        return 4;
      default:
        return 2; // Assuming ungraded or lower grades get 2 points
    }
  };

  const calculateTotalScores = (
    educations: Education[],
    certifications: Certification[]
  ) => {
    let totalEducationScore = 0;
    let totalCertificateScore = 0;

    // Calculate score for previous education (first entry)

    // Calculate score for previous education (first entry)
    if (currentEducation === "PhD" || currentEducation === "Master's") {
      totalEducationScore +=
        calculateScoreFromMarks(Number(currentMarks)) * 1.0;
    } else if (currentEducation === "Graduate") {
      totalEducationScore +=
        calculateScoreFromMarks(Number(currentMarks)) * 0.5;
    } else {
      totalEducationScore +=
        calculateScoreFromMarks(Number(currentMarks)) * 0.3;
    }

    if (prevEducation === "PhD" || prevEducation === "Master's") {
      totalEducationScore +=
        calculateScoreFromMarks(Number(prevEducationMarks)) * 1.0;
    } else if (prevEducation === "Graduate") {
      totalEducationScore +=
        calculateScoreFromMarks(Number(prevEducationMarks)) * 0.5;
    } else {
      totalEducationScore +=
        calculateScoreFromMarks(Number(prevEducationMarks)) * 0.3;
    }

    // Calculate score for additional education
    for (let i = 1; i < educations.length; i++) {
      totalEducationScore += calculateScoreFromMarks(
        Number(educations[i].marks)
      );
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
  const calculateSalary = (
    country: string,
    branch: string,
    educationLevel: string,
    ranking: string
  ) => {
    // Get salary from averageSalary based on selected parameters
    const salaryData = averageSalary[country]?.[branch]?.[educationLevel]?.[
      ranking
    ] as SalaryData | undefined;
    if (!salaryData) return { finalSalary: 0 };

    // Assuming salary is in range format "min - max"
    const [minSalary, maxSalary] = salaryData.entry_level_salary
      .split(" - ")
      .map((s: any) => parseInt(s.replace("₹", "").replace(/,/g, ""), 10));
    return { finalSalary: (minSalary + maxSalary) / 2 }; // Average salary for simplicity
  };

  // Handler for calculating the final salary
  const handleCalculate = () => {
    if (!country || !course) {
      toast.error("Country and Career Branch are required", {
        style: {
          marginTop: "80px",
        },
      });
      return;
    }

    // Calculate total loan amount with interest
    const totalLoanAmount =
      loanAmount * (1 + (interestRate / 100) * ((loanPeriod ?? 0) / 12));
    const amountWithScholarship =
      totalLoanAmount - ScholarshipAmount - selfFunded;

    // Calculate part-time salary
    let partTimeSalary = 0;
    if (partTimeJob === "Yes") {
      const [minSalary, maxSalary] = partTimeEarning[country].range
        .split(" - ")
        .map((s: any) => parseInt(s.replace("₹", "").replace(/,/g, ""), 10));
      partTimeSalary = ((minSalary + maxSalary) / 2) * 12; // Annual part-time salary
    }

    // Calculate total education scores
    const { totalEducationScore, totalCertificateScore } = calculateTotalScores(
      educations,
      certifications
    );
    const result = calculateSalary(
      country || "India",
      course || "Others",
      currentEducation || prevEducation || "10th Grade",
      ranking || "Others"
    );

    // Calculate initial final salary based on scores
    const initialFinalSalary =
      result.finalSalary *
      (totalEducationScore / 10 + totalCertificateScore / 10);
    const salaryProjection = [];

    let currentYear = new Date().getFullYear();
    let projectedSalary = initialFinalSalary;

    // Push initial year with zero salary
    salaryProjection.push({
      year: currentYear,
      salary: 0,
    });

    let PendingAmount = amountWithScholarship;

    for (let i = 1; i <= 10; i++) {
      if (i <= (courseDuration ?? 0) / 12) {
        // During course duration: Deduct part-time earnings from debt
        PendingAmount -= partTimeSalary;
      } else {
        // After course: Add full-time projected salary with annual growth
        const increasePercentage = Math.random() * (15 - 5) + 5;
        projectedSalary +=
          projectedSalary + projectedSalary * (increasePercentage / 100);

        PendingAmount -= projectedSalary;
      }

      // Record each year's portfolio balance
      salaryProjection.push({
        year: currentYear + i,
        salary: -PendingAmount.toFixed(2),
      });
    }
    // Scroll to output graph if reference is set
    if (outputGraphRef.current) {
      outputGraphRef.current.scrollIntoView({ behavior: "smooth" });
    }

    // Set the result
    setResult({ yearWiseData: salaryProjection, country });
  };

  return (
    <div>
      <div className="flex flex-col lg:flex-row justify-center gap-4 mt-10">
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center w-full lg:w-[450px]">
            <div className="flex justify-between items-center gap-20 mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label
                htmlFor="loan-tenure"
                className=" sm:text-base text-sm text-[#3A3A3A] pl-2"
              >
                Select loan amount
              </label>
              <TextField
                id="loan-tenure"
                value={loanAmount === 0 ? "" : loanAmount}
                onChange={amounthandleInputChange}
                size="small"
                className="w-36 bg-[#E6E6E6] text-[#4479CE] font-bold"
                InputProps={{
                  style: {
                    border: "none",
                    color: "#4479CE",
                    fontWeight: "bold",
                  },
                }}
                inputProps={{
                  min: 0,
                  max: 2000000,
                  type: "number",
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                    },
                  },
                }}
              />
            </div>
            <Slider
              value={loanAmount}
              min={0}
              max={20000000}
              onChange={amounthandleSliderChange}
              aria-label="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-auto"
              marks={marks}
              step={100000}
            />
            <div className="flex justify-between text-neutral-600 ">
              <span className="mr-2">0</span>
              <span className="">20000000</span>
            </div>
          </Box>
        </ThemeProvider>
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center w-full lg:w-[450px]">
            <div className="flex justify-between items-center gap-20 mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label
                htmlFor="loan-tenure"
                className="sm:text-base text-sm text-[#3A3A3A] pl-2"
              >
                Rate of interest(%){" "}
              </label>
              <TextField
                id="loan-tenure"
                value={interestRate == 0 ? "" : interestRate}
                onChange={ratehandleInputChange}
                size="small"
                className="w-28 bg-[#E6E6E6]  text-[#4479CE] font-bold "
                inputProps={{
                  min: 0,
                  max: 20,
                  type: "number",
                }}
                InputProps={{
                  style: {
                    border: "none",
                    color: "#4479CE",
                    fontWeight: "bold",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                    },
                  },
                }}
              />
            </div>
            <Slider
              value={interestRate}
              min={0}
              max={20}
              onChange={ratehandleSliderChange}
              aria-label="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-auto"
            />
            <div className="flex justify-between text-neutral-600 ">
              <span className="mr-2">0%</span>
              <span className="">20%</span>
            </div>
          </Box>
        </ThemeProvider>
      </div>
      <div className="flex  flex-col lg:flex-row justify-center gap-4">
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center w-full lg:w-[450px]">
            <div className="flex justify-between items-center  mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label
                htmlFor="self-amount"
                className=" sm:text-base text-sm text-[#3A3A3A] pl-2"
              >
                Self-Funded Portion (INR){" "}
              </label>
              <TextField
                id="self-amount"
                value={selfFunded == 0 ? "" : selfFunded}
                onChange={selfFundedHandleInputChange}
                size="small"
                className="w-36 bg-[#E6E6E6]  text-[#4479CE] font-bold "
                InputProps={{
                  style: {
                    border: "none",
                    color: "#4479CE",
                    fontWeight: "bold",
                  },
                }}
                inputProps={{
                  min: 0,
                  max: 20000000,
                  type: "number",
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                    },
                  },
                }}
              />
            </div>
            <Slider
              value={selfFunded}
              min={0}
              max={20000000}
              onChange={selfFundedHandleSliderChange}
              aria-label="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-auto"
              marks={marks}
              step={100000}
            />
            <div className="flex justify-between text-neutral-600">
              <span className="mr-2">0</span>
              <span className="">20000000</span>
            </div>
          </Box>
        </ThemeProvider>
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center w-full lg:w-[450px]">
            <div className="flex justify-between items-center  mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label
                htmlFor="loan-tenure"
                className=" sm:text-base text-sm text-[#3A3A3A] pl-2"
              >
                Scholarship and Grants (INR){" "}
              </label>
              <TextField
                id="loan-tenure"
                value={ScholarshipAmount == 0 ? "" : ScholarshipAmount}
                onChange={scholarshipAmountHandleInputChange}
                size="small"
                className="w-36 bg-[#E6E6E6]  text-[#4479CE] font-bold "
                inputProps={{
                  min: 0,
                  max: 20000000,
                  type: "number",
                }}
                InputProps={{
                  style: {
                    border: "none",
                    color: "#4479CE",
                    fontWeight: "bold",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                    },
                  },
                }}
              />
            </div>
            <Slider
              value={ScholarshipAmount}
              min={0}
              max={20000000}
              onChange={scholarshipAmountHandleSliderChange}
              aria-label="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-auto"
              marks={marks}
              step={100000}
            />
            <div className="flex justify-between text-neutral-600 ">
              <span className="mr-2">0</span>
              <span className="">20000000</span>
            </div>
          </Box>
        </ThemeProvider>
      </div>
      <div className="flex flex-col lg:flex-row justify-center gap-4">
        <ThemeProvider theme={theme}>
          <Box className="p-4 pl-2 items-center w-full lg:w-[450px] pr-6">
            <div className="flex justify-between items-center gap-20 mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label
                htmlFor="loan-tenure"
                className="sm:text-base text-sm text-[#3A3A3A] pl-2"
              >
                Loan Duration (Months)
              </label>
              <TextField
                id="loan-tenure"
                value={loanPeriod == 0 ? "" : loanPeriod}
                onChange={loanPeriodHandleInputChange}
                size="small"
                className="w-28 bg-[#E6E6E6]  text-[#4479CE] font-bold "
                inputProps={{
                  min: 0,
                  max: 180,
                  type: "number",
                }}
                InputProps={{
                  style: {
                    border: "none",
                    color: "#4479CE",
                    fontWeight: "bold",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                    },
                  },
                }}
              />
            </div>
            <Slider
              value={loanPeriod}
              min={0}
              max={180}
              onChange={loanPeriodHandleSliderChange}
              aria-label="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-auto"
            />
            <div className="flex justify-between text-neutral-600 ">
              <span className="mr-2">0 Month</span>
              <span className="">180 Months</span>
            </div>
          </Box>
        </ThemeProvider>
        <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418, mt: 2 }}>
          <InputLabel id="part-time-job">
            Will you do any part time job?
          </InputLabel>
          <Select
            labelId="part-time-job"
            id="part-time-job"
            value={partTimeJob}
            onChange={handlePartTime}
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
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={"Yes"}>Yes</MenuItem>
            <MenuItem value={"No"}>No</MenuItem>
          </Select>
        </FormControl>
      </div>
      <div className="flex flex-col lg:flex-row justify-center gap-0 lg:gap-8">
        <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
          <InputLabel id="select-current-education-label">
            Select Current Education
          </InputLabel>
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
        <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
          <TextField
            id="current-marks"
            value={currentMarks}
            type="number"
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
      <div className="flex flex-col lg:flex-row justify-center gap-0 lg:gap-8">
        <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
          <InputLabel id={`select-prev-education-label`}>
            Select Prev Education
          </InputLabel>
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
        <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
          <TextField
            id={`prev-education-marks`}
            value={prevEducationMarks}
            type="number"
            onChange={handlePrevEducationMarksChange}
            label="Enter Prev Education Marks (%)"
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
      <div className="flex flex-col lg:flex-row justify-center gap-0 lg:gap-8 ">
        <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
          <InputLabel id="select-course-label">Select Career Branch</InputLabel>
          <Select
            labelId="select-course-label"
            value={course}
            onChange={handleCourseChange}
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
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            {courses.map((ele) => (
              <MenuItem key={ele} value={ele}>
                {ele}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
          <InputLabel id="select-ranking-label">
            Select College Ranking
          </InputLabel>
          <Select
            labelId="select-ranking-label"
            value={ranking}
            onChange={handleRankingChange}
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
      <div className="flex flex-col lg:flex-row justify-center gap-0 lg:gap-8">
        <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
          <InputLabel id="demo-simple-select-autowidth-label">
            Select Course Duration
          </InputLabel>
          <Select
            labelId="demo-simple-select-autowidth-label"
            id="demo-simple-select-autowidth"
            value={courseDuration !== undefined ? String(courseDuration) : ""}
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
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={6}>6 Months</MenuItem>
            <MenuItem value={12}>12 Months</MenuItem>
            <MenuItem value={18}>18 Months</MenuItem>
            <MenuItem value={24}>24 Months</MenuItem>
            <MenuItem value={30}>30 Months</MenuItem>
            <MenuItem value={36}>36 Months</MenuItem>
            <MenuItem value={42}>42 Months</MenuItem>
            <MenuItem value={48}>48 Months</MenuItem>
            <MenuItem value={54}>54 Months</MenuItem>
            <MenuItem value={60}>60 Months</MenuItem>
          </Select>
        </FormControl>
        <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
          <InputLabel id="select-country-label">
            Select Target Country
          </InputLabel>
          <Select
            labelId="select-country-label"
            value={country}
            onChange={handleCountryChange}
            label="Select Target Country"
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
        <div
          className="flex flex-col lg:flex-row justify-center gap-0 lg:gap-8"
          key={index}
        >
          <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
            <TextField
              label="Certification Name"
              value={cert.certificationName}
              onChange={(e) =>
                handleCertificationChange(
                  index,
                  "certificationName",
                  e.target.value
                )
              }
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
          <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
            <InputLabel id={`prev-education-marks-label-${index}`}>
              Select Certificate Grade
            </InputLabel>
            <Select
              labelId={`prev-education-marks-label-${index}`}
              id={`prev-education-marks-${index}`}
              value={cert.grade}
              onChange={(e: SelectChangeEvent) =>
                handleCertificationChange(index, "grade", e.target.value)
              }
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
        <div
          className="flex flex-col lg:flex-row justify-center gap-0 lg:gap-8"
          key={index}
        >
          <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
            <InputLabel id={`select-prev-education-label-${index}`}>
              Select Additional Education
            </InputLabel>
            <Select
              labelId={`select-prev-education-label-${index}`}
              value={education.level}
              onChange={(e) =>
                handleEducationChange(index, "level", e.target.value)
              }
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
          <FormControl sx={{ m: 1, minWidth: isMobile ? "" : 418 }}>
            <TextField
              id={`prev-education-marks-${index}`}
              value={education.marks}
              type="number"
              onChange={(e) =>
                handleEducationChange(index, "marks", e.target.value)
              }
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
      <div className="flex flex-col lg:flex-row justify-center px-2 lg:px-0 gap-6">
        <div className="flex flex-col lg:flex-row justify-center gap-0 lg:gap-12 pt-4">
          <button
            className=" border-gradient p-2 lg:w-[418px] h-[58px] w-full rounded-10 mt-1.5 text-white font-bold"
            onClick={addEducation}
          >
            <div className="text-gradient font-bold">
              + Add Additional Education
            </div>
          </button>
          <button
            className=" border-gradient p-2 lg:w-[418px] h-[58px] w-full rounded-10 mt-1.5 text-white font-bold"
            onClick={addCertification}
          >
            <div className="text-gradient font-bold">
              + Add Additional Certification
            </div>
          </button>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-center gap-4 pt-10 px-2 lg:px-0">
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
