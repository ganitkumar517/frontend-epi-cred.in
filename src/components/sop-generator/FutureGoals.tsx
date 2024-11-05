"use client";

import React, { useEffect, useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, LinearProgress, Typography } from "@mui/material";
import { useSopGeneratorMutation } from "@/store/api/toolsApi";
import { useFormik } from "formik";
import * as Yup from "yup";

const FutureGoals = ({ onPrevious, setData, data }: { onPrevious: () => void, setData: any, data: any }) => {
  const [selectedGoal, setSelectedGoal] = useState<string>("");
  const [progress, setProgress] = useState<number>(0);
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [sopGenerator, { isLoading }] = useSopGeneratorMutation()
  const [responseData, setResponseData] = useState('');


  const formik = useFormik({
    initialValues: {
      careerGoal: data.careerGoal || "",
    },
    validationSchema: Yup.object({
      careerGoal: Yup.string().required("This field is required"),
    }),
    onSubmit: (values) => {
      setData((prevData: any) => ({
        ...prevData,
        careerGoal: values.careerGoal,
      }));
      handleSubmitSop();
      handleDialogOpen();
    },
  });
  const handleSubmitSop = () => {

    const resultPrompt = `
    Personal & Program Information
    Full Name: ${data.personalDetails?.fullName || "Not provided"}
    Email: ${data.personalDetails?.email || "Not provided"}
    Country: ${data.personalDetails?.country || "Not provided"}
    University/College: ${data.personalDetails?.university || "Not provided"}
    Program Name: ${data.personalDetails?.program || "Not provided"}
    
    Academic Background
    Highest Education: ${data.AcademicDetails?.highestEducation || "Not provided"}
    University/College Name: ${data.AcademicDetails?.university || "Not provided"}
    Field of Study: ${data.AcademicDetails?.fieldOfStudy || "Not provided"}
    GPA: ${data.AcademicDetails?.gpa || "Not provided"}
    Relevant Courses: ${data.AcademicDetails?.relevantCourses || "Not provided"}
    Academic Achievements: ${data.AcademicDetails?.achievements || "Not provided"}
    
    Project & Research Work
    Have you completed any significant projects? ${data.projectDetails?.significantProjects || "Not provided"}
    Project Description: ${data.projectDetails?.projectDescription || "Not provided"}
    
    Financial Background and Challenges
    Have you faced financial challenges in pursuing your education? ${data.FinancialBackground?.financialChallenges || "Not provided"}
    Management Strategies: ${data.FinancialBackground?.managementStrategies || "Not provided"}
    
    Work Experience
    Have you worked in any professional role? ${data.WorkExperience?.length ? "Yes" : "No"}
    ${data.WorkExperience?.map((job: any, index: number) => `
    Company Name: ${job.companyName}
    Job Title: ${job.jobTitle}
    Key Skills Learned: ${job.skillsLearned}
    Projects Worked On: ${job.projects || "Not specified"}
    Job Description: ${job.jobDescription}
    `).join("\n")}
    
    Extracurricular Activities
    Have you been involved in extracurricular activities? ${data.ExtraCurricular ? "Yes" : "No"}
    Organization/Club Name: ${data.ExtraCurricular?.organizationName || "Not provided"}
    Your Role: ${data.ExtraCurricular?.role || "Not provided"}
    Your Responsibilities: ${data.ExtraCurricular?.responsibility || "Not provided"}
    Awards & Recognition: ${data.ExtraCurricular?.awards.join(", ") || "Not provided"}
    
    Community Service
    Have you participated in community service? ${data.participated || "Not provided"}
    Contribution: ${data.CommunityService?.join(", ") || "Not specified"}
    
    Motivation for the Program
    Why did you choose this program? ${data.Motivation?.programOption || "Not provided"}
    Additional Explanation (if other): ${data.Motivation?.programInput || "Not provided"}
    Why this university? ${data.Motivation?.universityOption || "Not provided"}
    Additional Explanation (if other): ${data.Motivation?.universityInput || "Not provided"}
    
    Fit for the Program
    What skills or experiences make you a good fit for this course? ${data.program?.selectedOption || "Not provided"}
    Program Input Value: ${data.program?.inputValue || "Not provided"}
    
    Future Goals
    What are your career goals after completing this program? ${data.careerGoal || "Not provided"}
    `;


    sopGenerator({ data: resultPrompt }).then((res) => {
      console.log(res, "data")
      setResponseData(res?.data?.data)
    }).catch((err) => {
      console.log(err, "this is error")
    })
  };


  const handleDialogOpen = () => {
    setIsDialogOpen(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 1000);
  };



  const downloadFile = (type: "doc" | "txt" | "pdf") => {
    const blob = new Blob([responseData], { type: "text/plain;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Statement_of_Purpose.${type}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="py-16">
      <div className="flex justify-center items-center gap-24 ">
        <h1 className="text-4xl text-[#020238] font-bold">Future Goals</h1>
        <p className="text-[#DA00FF] text-base pl-12 pt-3 font-semibold">
          Step 10 <span className="text-[#E6E6E6]">of 10</span>{" "}
        </p>
      </div>
      <form onSubmit={formik.handleSubmit}      >
        <div
          className="py-7 rounded-2xl w-[900px] ml-12 mt-8 px-14"
          style={{ boxShadow: "0px 8px 32px 0px rgba(68, 121, 206, 0.16)" }}
        >
          <div className="py-5 h-36">
            <label className="block mb-6 text-base font-sarabun font-semibold text-[#02347D]">
              What are your career goals after completing this program?
              <span className="text-red-700">*</span>{" "}
            </label>
            <select
              id="careerGoal"
              name="careerGoal"
              value={formik.values.careerGoal}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="border border-gray-300 text-[#969696] text-base block w-[735px] h-[50px] outline-none px-2 rounded-2xl"
            >
              <option value="">Select an option</option>
              <option value="Research">Research</option>
              <option value="Industry">Industry</option>
              <option value="Academics">Academics</option>
              <option value="Other">Other</option>
            </select>
            {formik.touched.careerGoal && formik.errors.careerGoal && (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.careerGoal as string}
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-between mt-8 px-32">
          <button
            className="shin bg-white border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
            onClick={onPrevious}
          >
            <div className="text-gradient">Previous</div>
          </button>
          <button
            type="submit"
            className="shin bg-custom-effect p-2 w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
          >
            Submit
          </button>
        </div>
      </form>
      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} >
        <DialogTitle>Generating SOP</DialogTitle>
        <DialogContent className="w-[600px] h-[100px]">
          {progress < 100 ? (
            <>
              <Typography>Generating your SOP document...</Typography>
              <LinearProgress variant="determinate" value={progress} />
              <Typography align="center" mt={2}>{progress}%</Typography>
            </>
          ) : (
            <>
              <Typography>Your SOP is ready for download!</Typography>
              <DialogActions>
                <Button onClick={() => downloadFile("doc")}>Download as DOC</Button>
                <Button onClick={() => downloadFile("txt")}>Download as TXT</Button>
                <Button onClick={() => downloadFile("pdf")}>Download as PDF</Button>
              </DialogActions>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FutureGoals;
