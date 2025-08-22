"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Button, MenuItem, Select, Typography, CircularProgress } from "@mui/material";
import { useSopGeneratorMutation } from "@/store/api/toolsApi";
import { jsPDF } from "jspdf";
import { convert } from 'html-to-text';

// Import React Quill dynamically to support SSR
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css";

const SopEditor = ({ onBack, data }: { onBack: () => void; data: any }) => {
  const [sopText, setSopText] = useState<string>("");
  const [downloadFormat, setDownloadFormat] = useState<"txt" | "pdf" | "doc">("txt");
  const [fontFamily, setFontFamily] = useState<string>("Helvetica");
  const [sopGenerator] = useSopGeneratorMutation();
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchSopText = async () => {
      setLoading(true); // Show loading indicator
      try {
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
`;// Truncated for brevity

        const res = await sopGenerator({ data: resultPrompt }).unwrap();
        setSopText(res?.data || "");
      } catch (error) {
        console.error("Error fetching SOP text:", error);
      } finally {
        setLoading(false); // Hide loading indicator
      }
    };
    fetchSopText();
  }, [sopGenerator]);


  const downloadFile = (type: "txt" | "pdf" | "doc") => {
    const sopContent = sopText.replace(/#/g, "")
    const plainText = convert(sopContent, {
      wordwrap: 100,
    });

    const heading = "Statement of Purpose";

    if (type === "pdf") {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      doc.setFont(fontFamily);
      doc.setFontSize(16);
      doc.text(heading, 40, 40);
      doc.setFontSize(12);

      const lineHeight = 20;
      const marginLeft = 40;
      const marginRight = 40;
      const pageWidth = doc.internal.pageSize.width;
      const pageHeight = doc.internal.pageSize.height;
      const maxLineWidth = pageWidth - marginLeft - marginRight;
      let y = 80;

      const contentLines = doc.splitTextToSize(plainText, maxLineWidth);

      contentLines.forEach((line: string) => {
        if (y + lineHeight > pageHeight - 40) {
          doc.addPage();
          y = 60;
        }
        doc.text(line, marginLeft, y);
        y += lineHeight;
      });

      doc.save("Statement_of_Purpose.pdf");
    } else if (type === "doc") {
      const blob = new Blob([`${heading}\n\n${plainText}`], { type: "application/msword;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Statement_of_Purpose.doc");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } else {
      const blob = new Blob([`${heading}\n\n${plainText}`], { type: "text/plain;charset=utf-8" });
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
    <div className="p-4 flex flex-col max-w-full w-full mt-16">
      <Typography variant="h5" gutterBottom>
        Edit Your SOP
      </Typography>
      {loading ? (
        <CircularProgress className="ml-16" />
      ) : (
        <>
          <div className="flex gap-5 mb-5">
            <Select
              value={downloadFormat}
              onChange={(e) => setDownloadFormat(e.target.value as "txt" | "pdf" | "doc")}
              className=" "
            >
              <MenuItem value="txt">Download as TXT</MenuItem>
              <MenuItem value="pdf">Download as PDF</MenuItem>
              <MenuItem value="doc">Download as DOC</MenuItem>
            </Select>
            <Select
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
            >
              <MenuItem value="Helvetica">Font Helvetica</MenuItem>
              <MenuItem value="Times">Font Times New Roman</MenuItem>
              <MenuItem value="Courier">Courier</MenuItem>
            </Select>

          </div>
          <ReactQuill
            theme="snow"
            value={sopText}
            onChange={setSopText}
            className="h-full lg:min-w-[600px] mb-4"
          />
          <div className="flex flex-col md:flex-row justify-between w-full mt-8 px-4  gap-4 lg:gap-0">
            <button
              className="shin bg-white border-gradient p-2 w-full md:w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
              onClick={onBack}
            >
              <div className="text-gradient">Back</div>
            </button>

            <button
              className="shin bg-custom-effect p-2 w-full md:w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom "
              onClick={() => downloadFile(downloadFormat)}

            >
              Download
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default SopEditor;


