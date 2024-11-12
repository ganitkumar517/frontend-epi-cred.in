"use client";

import React, { useEffect, useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, LinearProgress, Typography } from "@mui/material";
import { useSopGeneratorMutation } from "@/store/api/toolsApi";
import { useFormik } from "formik";
import * as Yup from "yup";
import { jsPDF } from "jspdf";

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

    },
  });

  const handleSubmitData = () => {
    setData((prevData: any) => ({
      ...prevData,
      careerGoal: formik.values.careerGoal,
    }));
    handleSubmitSop();
    handleDialogOpen();
  }
  const handleSubmitSop = () => {

    const resultPrompt = `
Personal & Program Information
Full Name: ${data.personalDetails?.fullName || "N/A"}
Email: ${data.personalDetails?.email || "N/A"}
Country: ${data.personalDetails?.country || "N/A"}
University/College: ${data.personalDetails?.university || "N/A"}
Program Name: ${data.personalDetails?.program || "N/A"}

Academic Background
Highest Education: ${data.AcademicDetails?.highestEducation || "N/A"}
University/College Name: ${data.AcademicDetails?.university || "N/A"}
Field of Study: ${data.AcademicDetails?.fieldOfStudy || "N/A"}
GPA: ${data.AcademicDetails?.gpa || "N/A"}
Relevant Courses: ${data.AcademicDetails?.relevantCourses || "N/A"}
Academic Achievements: ${(data.AcademicDetails?.achievement || ["N/A"]).join(", ")}

Project & Research Work
Have you completed any significant projects? ${data.projectDetails?.significantProjects || "N/A"}
If yes, describe one project and its impact: ${data.projectDetails?.projectDescription || "N/A"}

Financial Background and Challenges
Have you faced financial challenges in pursuing your education? ${data.FinancialBackground?.financialChallenges || "N/A"}
If yes, how did you manage or overcome them? ${data.FinancialBackground?.managementStrategies || "N/A"}

Work Experience
Have you worked in any professional role? ${data.WorkExperience?.length > 0 ? 'Yes' : 'No'}
${(data.WorkExperience || []).map((experience: any) => `
Company Name: ${experience?.companyName || "N/A"}
Job Title: ${experience?.jobTitle || "N/A"}
Key Skills Learned: ${experience?.skillsLearned || "N/A"}
Job Description: ${experience?.jobDescription || "N/A"}
`).join('\n')}

Extracurricular Activities
Have you been involved in extracurricular activities? ${data.ExtraCurricular?.selectedOption || "N/A"}
${(data.ExtraCurricular?.curricular || []).map((activity: any) => `
Organization/Club Name: ${activity?.organizationName || "N/A"}
Your Role: ${activity?.role || "N/A"}
Your Responsibilities: ${activity?.responsibility || "N/A"}
`).join('\n')}
Awards & Recognition
Have you received any awards or honors? ${data.ExtraCurricular?.awards?.selectValue || "N/A"}
Awards: ${(data.ExtraCurricular?.awards?.awards || ["N/A"]).join(", ")}

Community Service
Have you participated in community service? ${data.CommunityService?.participated || "N/A"}
If yes, describe your role and contribution: ${(data.CommunityService?.skills || ["N/A"]).join(", ")}

Motivation for the Program
Why did you choose this program? ${data.Motivation?.programOption || "N/A"}
If other, briefly explain: ${data.Motivation?.programInput || "N/A"}
Why this university? ${data.Motivation?.universityOption || "N/A"}
If other, briefly explain: ${data.Motivation?.universityInput || "N/A"}

Fit for the Program
What skills or experiences make you a good fit for this course? ${data.program?.inputValue || "N/A"}
How do you plan to contribute to the university? ${data.program?.selectedOption || "N/A"}

Future Goals
What are your career goals after completing this program? ${data.careerGoal || "N/A"}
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
    if (type === "pdf") {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      const lineHeight = 14;
      const marginLeft = 40;
      const marginRight = 40;
      const pageWidth = doc.internal.pageSize.width;
      const pageHeight = doc.internal.pageSize.height;
      const maxLineWidth = pageWidth - marginLeft - marginRight;
      let y = 60;

      const contentLines = doc.splitTextToSize(responseData, maxLineWidth);

      contentLines.forEach((line: any) => {
        if (y + lineHeight > pageHeight - 40) {
          doc.addPage();
          y = 60;
        }
        doc.text(line, marginLeft, y);
        y += lineHeight;
      });

      doc.save("Statement_of_Purpose.pdf");
    } else {
      const blob = new Blob([responseData], { type: "text/plain;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Statement_of_Purpose.${type}`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="py-16 px-4 md:px-8">
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-24">
        <h1 className="text-2xl md:text-4xl text-[#020238] font-bold">Future Goals</h1>
        <p className="text-[#DA00FF] text-sm md:text-base pt-3 font-semibold">
          Step 10 <span className="text-[#E6E6E6]">of 10</span>
        </p>
      </div>
      <form onSubmit={formik.handleSubmit}>
        <div
          className="py-7 rounded-2xl w-full max-w-[900px] mx-auto mt-8 px-6 md:px-14"
          style={{ boxShadow: "0px 8px 32px 0px rgba(68, 121, 206, 0.16)" }}
        >
          <div className="py-5 h-auto md:h-36">
            <label className="block mb-3 md:mb-6 text-sm md:text-base font-sarabun font-semibold text-[#02347D]">
              What are your career goals after completing this program?
              <span className="text-red-700">*</span>
            </label>
            <select
              id="careerGoal"
              name="careerGoal"
              value={formik.values.careerGoal}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="border border-gray-300 text-[#969696] text-sm md:text-base block w-full md:max-w-[735px] h-[50px] outline-none px-2 rounded-2xl"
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
        <div className="flex flex-col md:flex-row justify-between mt-8 gap-4 px-6 md:px-32">
            <button
              type="button"
              className="shin bg-white border-gradient p-2 w-full md:w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
              onClick={onPrevious}
            >
              <div className="text-gradient">Back</div>
            </button>
            <button
              type="submit"
              onClick={handleSubmitData}
              className="shin bg-custom-effect p-2 w-full md:w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
            >
            Show Results
            </button>
          </div>
      </form>
      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
        <DialogTitle>Generating SOP</DialogTitle>
        <DialogContent className="w-full max-w-[600px] h-auto md:h-[100px]">
          {progress < 100 ? (
            <>
              <Typography>Generating your SOP document...</Typography>
              <LinearProgress variant="determinate" value={progress} />
              <Typography align="center" mt={2}>{progress}%</Typography>
            </>
          ) : (
            <>
              <Typography>Your SOP is ready for download!</Typography>
              <div className="flex flex-col md:flex-row gap-2 py-4">
                <Button onClick={() => downloadFile("doc")}>Download as DOC</Button>
                <Button onClick={() => downloadFile("txt")}>Download as TXT</Button>
                <Button onClick={() => downloadFile("pdf")}>Download as PDF</Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FutureGoals;
