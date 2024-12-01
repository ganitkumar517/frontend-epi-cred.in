"use client";

import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  LinearProgress,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useSopGeneratorMutation } from "@/store/api/toolsApi";
import { useFormik } from "formik";
import * as Yup from "yup";
import { jsPDF } from "jspdf";

const FutureGoals = ({ onPrevious, setData, data }: { onPrevious: () => void; setData: any; data: any }) => {
  const [progress, setProgress] = useState<number>(0);
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [sopGenerator] = useSopGeneratorMutation();
  const [responseData, setResponseData] = useState("");

  const formik = useFormik({
    initialValues: {
      careerGoal: data.careerGoal || "",
    },
    validationSchema: Yup.object({
      careerGoal: Yup.string().required("This field is required"),
    }),
    onSubmit: () => {
      handleSubmitData();
    },
  });

  const handleSubmitData = () => {
    setData((prevData: any) => ({
      ...prevData,
      careerGoal: formik.values.careerGoal,
    }));
    handleSubmitSop();
    handleDialogOpen();
  };

  const handleSubmitSop = () => {
    const resultPrompt = `...`; // Prompt content truncated for brevity

    sopGenerator({ data: resultPrompt })
      .then((res) => {
        setResponseData(res?.data?.data);
      })
      .catch((err) => {
        console.error(err);
      });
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
        <div className="flex flex-col md:flex-row justify-between mt-8 md:gap-16 gap-4 px-6 md:px-32">
          <button
            type="button"
            className="shin bg-white border-gradient p-2 w-full md:w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom md:order-1 order-2"
            onClick={onPrevious}
          >
            <div className="text-gradient">Back</div>
          </button>
          <button
            type="submit"
            disabled={!formik.isValid || !formik.dirty}
            className={`shin p-2 w-full md:w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom md:order-2 order-1 ${
              formik.isValid && formik.dirty ? "bg-custom-effect" : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Show Results
          </button>
        </div>
      </form>
      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
        <DialogTitle>
          Generating SOP
          <IconButton
            aria-label="close"
            onClick={() => setIsDialogOpen(false)}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent className="w-full max-w-[600px] h-auto md:h-[100px]">
          {progress < 100 ? (
            <>
              <Typography>Generating your SOP document...</Typography>
              <LinearProgress variant="determinate" value={progress} />
              <Typography align="center" mt={2}>
                {progress}%
              </Typography>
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
