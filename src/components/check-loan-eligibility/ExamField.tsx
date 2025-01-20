import React, { useState } from "react";
import { ToggleButton, ToggleButtonGroup, TextField, Select, MenuItem } from "@mui/material";

const exams = [
  { name: "GRE", min: 260, max: 340 },
  { name: "GMAT", min: 200, max: 800 },
  { name: "Duolingo", min: 10, max: 160 },
  { name: "IELTS", min: null, max: null }, // No range for IELTS
  { name: "TOEFL", min: 78, max: 120 },
];

interface Exam {
  name: string;
  status: string;
  score: string | number;  // Allow both string and number
  error: string;
}

const ExamField = () => {
  const [examData, setExamData] = useState<Exam[]>(
    exams.map((exam) => ({
      name: exam.name,
      status: "Not Applicable", // Default status
      score: "",
      error: "",
    }))
  );

  const handleToggle = (index: number, newStatus: string) => {
    const updatedExamData = [...examData];
    const currentExam = updatedExamData[index];
    currentExam.status = newStatus || "Not Applicable"; // Set default to "Not Applicable" if null
    currentExam.score = ""; // Reset score when toggling
    currentExam.error = ""; // Clear error when toggling
    setExamData(updatedExamData);
  };

  const handleScoreChange = (index: number, value: string | number) => {
    const updatedExamData = [...examData];
    const currentExam = updatedExamData[index];

    // Convert value to a number if it's a string
    const numericValue = typeof value === 'string' ? parseFloat(value) : value;

    currentExam.score = value;  // You can keep it as string or numeric value

    // Validate the score
    const { min, max } = exams[index];

    // Ensure value is a valid number for comparison
    if (min !== null && max !== null && !isNaN(numericValue)) {
      if (numericValue < min || numericValue > max) {
        currentExam.error = `Score must be between ${min} and ${max}`;
      } else {
        currentExam.error = "";  // Clear error if valid
      }
    } else {
      currentExam.error = "";  // No validation needed for IELTS or if min/max is null
    }

    setExamData(updatedExamData);
  };

  return (
    <div className="space-y-6 pt-8">
      {examData.map((exam, index) => (
        <div key={index} className="flex flex-col space-y-4">
          <div className="flex lg:gap-[420px] sm:gap-36 items-center space-x-6">
            <label className="text-base font-medium text-gray-700 w-32">
              {exam.name}
            </label>
            <ToggleButtonGroup
              value={exam.status}
              exclusive
              onChange={(e, newStatus) => handleToggle(index, newStatus)}
              aria-label={`${exam.name} status`}
              className="flex flex-col md:flex-row justify-center " // For responsiveness with Tailwind
            >
              <ToggleButton
                value="Not Applicable"
                aria-label="Not Applicable"
                style={{
                  backgroundColor: exam.status === "Not Applicable" ? "#4caf50" : "#f1f1f1",
                  color: exam.status === "Not Applicable" ? "#fff" : "#000",
                  textTransform: "none",
                  padding: "10px 20px", // Adjust padding for better clickability
                  fontWeight: "bold",
                  width: "100%", // Default to full width for smaller screens
                  maxWidth: "300px",
                  height: "56px" // Limit width on larger screens
                }}
              >
                Not Applicable
              </ToggleButton>
              <ToggleButton
                value="Taken"
                aria-label="Taken"
                style={{
                  backgroundColor: exam.status === "Taken" ? "#4caf50" : "#f1f1f1",
                  color: exam.status === "Taken" ? "#fff" : "#000",
                  textTransform: "none",
                  padding: "10px 20px",
                  fontWeight: "bold",
                  width: "100%", // Default to full width for smaller screens
                  maxWidth: "200px", // Limit width on larger screens
                }}
              >
                Taken
              </ToggleButton>
            </ToggleButtonGroup>
          </div>
          {exam.name === "IELTS" && exam.status === "Taken" ? (
            <div className="flex flex-col">
              <Select
                value={exam.score}
                onChange={(e) => handleScoreChange(index, e.target.value)}
                displayEmpty
                variant="outlined"
                fullWidth
              >
                <MenuItem value="" disabled>Select IELTS score</MenuItem>
                {[6, 6.5, 7, 7.5, 8, 8.5, 9].map((score) => (
                  <MenuItem key={score} value={score}>{score}</MenuItem>
                ))}
              </Select>
              {exam.error && <p className="text-red-500">{exam.error}</p>}
            </div>
          ) : (
            exam.status === "Taken" && (
              <div className="flex flex-col">
                <TextField
                  type="number"
                  value={exam.score}
                  onChange={(e) => handleScoreChange(index, e.target.value)}
                  label={`Enter ${exam.name} score`}
                  variant="outlined"
                  size="small"
                  error={!!exam.error}
                  helperText={exam.error}
                  fullWidth
                />
              </div>
            )
          )}
        </div>
      ))}
    </div>
  );
};

export default ExamField;
