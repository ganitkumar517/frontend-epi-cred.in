import React, { useEffect, useState } from "react";
import Image from "next/image";
import CalculatorDialogue from "./CalculatorDialogue";

// image imports
import UG from "../../../public/study-abroad/ProgramDetails/UG.svg";
import PG from "../../../public/study-abroad/ProgramDetails/PG.svg";
import { useStudyAbroadProgramListMutation } from "../../store/Api";
import { Autocomplete, TextField } from "@mui/material";

interface ProgramDetailsTabProps {
  programListPayload: any;
  setProgramListPayload: React.Dispatch<React.SetStateAction<any>>;
  costData: { data: number } | null;
}

interface ProgramList {
  data: {
    [programName: string]: {
      [durationIndex: number]: {
        fee: number;
        duration: string;
      };
    };
  };
}

interface Program {
  [key: string]: { [key: number]: { fee: number; duration: string } };
}

const ProgramDetailsTab: React.FC<ProgramDetailsTabProps> = ({
  programListPayload,
  setProgramListPayload,
  costData,
}) => {
  const [programLevel, setProgramLevel] = useState("UG");
  const [programName, setProgramName] = useState<string>("");
  const [postProgram, { isLoading }] = useStudyAbroadProgramListMutation();
  const [programList, setProgramList] = useState<ProgramList>({ data: {} });
  const [selectedDurationIndex, setSelectedDurationIndex] = useState<number>(0);
  const [programFee, setProgramFee] = useState<number>(0);
  const [programDuration, setProgramDuration] = useState("");

  useEffect(() => {
    postProgram({ branchName: programLevel, ...programListPayload })
      .then((res: any) => setProgramList(res))
      .catch((err: any) => console.log(err));
  }, [programLevel]);

  useEffect(() => {
    if (programList?.data && programName && selectedDurationIndex !== null) {
      const programData = programList.data[programName];
      if (programData) {
        const selectedProgram =
          Object.values(programData)[selectedDurationIndex];
        if (selectedProgram) {
          setProgramFee(selectedProgram.fee);
          setProgramDuration(selectedProgram.duration);
        }
      }
    }
  }, [programList, programName, selectedDurationIndex]);

  useEffect(() => {
    setProgramListPayload((prev: any) => ({
      ...prev,
      branchName: programLevel,
      programName,
      programFee: programFee,
    }));
  }, [programFee]);

  const handleSelectBranch = (value: string) => {
    setProgramLevel(value);
  };
  const getDurationOptions = () => {
    if (programList?.data && programList?.data[programName]) {
      return Object.keys(programList.data[programName]).map(
        (key) => programList.data[programName][parseInt(key)]?.duration
      );
    }
    return [];
  };
  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Program Details</h5>
      <div className="flex flex-col gap-12">
        <CalculatorDialogue step={0} costData={costData?.data} />
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">Select your program level</p>
          <div className="flex justify-start">
            <div
              className={`border rounded-10 p-2 w-52 h-52 text-center flex justify-between flex-col shrink-0 cursor-pointer hover:border-[#2B2B2B] mr-16 ${
                programLevel === "UG" ? "border-gradient" : ""
              }`}
              onClick={() => handleSelectBranch("UG")}
            >
              <Image
                src={UG}
                alt="UG"
                width={202}
                height={202}
                className="rounded-10 h-[160px] w-[202px]"
              />
              <span className="font-semibold">UG</span>
            </div>
            <div
              className={`border rounded-10 p-2 w-52 h-52 text-center flex justify-between flex-col shrink-0 cursor-pointer hover:border-[#2B2B2B] ${
                programLevel === "PG" ? "border-[#2B2B2B]" : ""
              }`}
              onClick={() => handleSelectBranch("PG")}
            >
              <Image
                src={PG}
                alt="PG"
                width={202}
                height={202}
                className="rounded-10 h-[160px] w-[202px]"
              />
              <span className="font-semibold">PG</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">Name and Duration</p>
          <div className="flex justify-start">
            <div className="mr-16">
              <p className="font-bold text-md mb-3 text-[#4479CE]">
                Program Name
              </p>
              {/* <input
                type="text"
                placeholder="Enter school / College name ..."
                value={programName}
                onChange={(e) => setProgramName(e.target.value)}
                className="w-[350px] p-3 border-2 rounded-2xl border-[#E6E6E6]"
              /> */}
              <Autocomplete
                value={programName}
                inputValue={programName}
                onInputChange={(event, newInputValue) => {
                  setProgramName(newInputValue);
                }}
                id="controllable-states-demo"
                options={programList.data ? Object.keys(programList.data) : []}
                sx={{ width: 300, borderRadius: "10px" }}
                renderInput={(params) => (
                  <TextField {...params} label="Select Program Name" />
                )}
              />
            </div>
            <div>
              <p className="font-bold text-md mb-3 text-[#4479CE]">
                Program Duration
              </p>
              <Autocomplete
                value={programDuration}
                inputValue={programDuration}
                onChange={(event, newValue, reason, details) => {
                  const selectedIndex = details?.option
                    ? getDurationOptions().indexOf(newValue || "")
                    : -1;
                  setSelectedDurationIndex(selectedIndex);
                }}
                onInputChange={(event, newInputValue) => {
                  setProgramDuration(newInputValue);
                }}
                id="controllable-states-demo"
                options={getDurationOptions()}
                sx={{ width: 300, borderRadius: "10px" }}
                renderInput={(params) => (
                  <TextField {...params} label="Select Program Duration" />
                )}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#4479CE]">Tuition Fee</p>
          <input
            type="text"
            value={programFee}
            placeholder="$ 1200"
            onChange={(e) => setProgramFee(parseInt(e.target.value))}
            className="w-[350px] p-3 border-2 rounded-2xl border-[#E6E6E6]"
          />
        </div>
      </div>
    </div>
  );
};

export default ProgramDetailsTab;