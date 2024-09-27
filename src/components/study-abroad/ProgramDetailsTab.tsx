import React, { useEffect, useState } from "react";
import Image from "next/image";
import CalculatorDialogue from "./CalculatorDialogue";

// image imports
import UG from "../../../public/study-abroad/ProgramDetails/UG.svg";
import PG from "../../../public/study-abroad/ProgramDetails/PG.svg";
import { Autocomplete, TextField } from "@mui/material";
import { useStudyAbroadProgramListMutation } from "@/store/api/toolsApi";
import MobileCalculatorDialogue from "./MobileCalculatorDialogue";

interface ProgramDetailsTabProps {
  programListPayload: any;
  setProgramListPayload: React.Dispatch<React.SetStateAction<any>>;
  costData: { data: number } | null;
}

interface IAllProgram {
  universityId: string,
  _id: string,
  PG: [IProgram]
  UG: [IProgram]
}

interface IProgram {
  _id: string,
  programDetails: {
    programName: string,
    programDuration: string,
    programFee: number,
    subject: string,
    eligibility: string
  }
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
  const [allPrograms, setAllPrograms] = useState<IAllProgram>()
  const [programName, setProgramName] = useState<string>("");
  const [postProgram, { isLoading }] = useStudyAbroadProgramListMutation();
  const [programList, setProgramList] = useState<IProgram[]>();
  const [selectedDurationIndex, setSelectedDurationIndex] = useState<number>(0);
  const [programFee, setProgramFee] = useState<number>(0);
  const [programDuration, setProgramDuration] = useState<string>('0');

  useEffect(() => {
    postProgram({ branchName: programLevel, ...programListPayload })
      .then((res: any) => {
        setAllPrograms(res?.data?.data[0])
      })
      .catch((err: any) => console.log(err));
  }, [programListPayload]);

  useEffect(() => {
    console.log(programLevel)
    console.log(allPrograms)
    if (programLevel === "UG") {

      setProgramList(allPrograms?.UG)
    } else {
      setProgramList(allPrograms?.PG)
    }

    console.log("programList", programList)
  }, [programLevel, allPrograms])

  useEffect(() => {
    if (programList && programName !== "") {
      const programData = programList.filter(
        (program) => program.programDetails.programName === programName
      );
      if (programData.length && selectedDurationIndex > -1) {
        console.log(selectedDurationIndex)
        setProgramFee(programData[selectedDurationIndex].programDetails.programFee);
        setProgramDuration(programData[selectedDurationIndex].programDetails.programDuration);

      }
    }
  }, [programList, selectedDurationIndex, programName]);

  useEffect(() => {
    console.log("prograFee", programFee)
    console.log("programDuration", programDuration)
    console.log("programName", programName)
    console.log("programLevel", programLevel)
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
    if (programList && programName) {
      const list = programList.filter((program) => program.programDetails.programName === programName).map(e => e.programDetails.programDuration)
      console.log("durationlist", list)
      return list
    }
    return [];
  };

  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Program Details</h5>
      <div className="flex flex-col gap-12">
        <CalculatorDialogue step={0} costData={costData?.data} />
        <MobileCalculatorDialogue step={0} costData={costData?.data} />


        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">Select your program level</p>
          <div className="flex sm:flex-row flex-col justify-center gap-5 sm:gap-0 sm:justify-start">
            <div
              className={`border rounded-10 p-2 sm:w-52 w-60 sm:h-52 h-56  text-center flex justify-between flex-col shrink-0 cursor-pointer  mr-16 ${programLevel === "UG" ? "border-gradient" : "border-[e6e6e6]"
                }`}
              onClick={() => handleSelectBranch("UG")}
            >
              <Image
                src={UG}
                alt="UG"
                width={202}
                height={202}
                className="rounded-10 sm:h-[160px] sm:w-[202px] w-full"
              />
              <span className="font-semibold">UG</span>
            </div>
            <div
              className={`border rounded-10 p-2 sm:w-52  w-60 sm:h-52 h-56 text-center flex justify-between flex-col shrink-0 cursor-pointer  ${programLevel === "PG" ? "border-gradient" : "border-[e6e6e6]"
                }`}
              onClick={() => handleSelectBranch("PG")}
            >
              <Image
                src={PG}
                alt="PG"
                width={202}
                height={202}
                className="rounded-10 sm:h-[160px] sm:w-[202px] w-full"
              />
              <span className="font-semibold">PG</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">Name and Duration</p>
          <div className="flex sm:flex-row flex-col sm:gap-0 gap-4 justify-start">
            <div className="lg:mr-16 mr-12">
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
                  setProgramDuration('0')
                  setProgramFee(0)
                }}
                id="controllable-states-demo"
                options={programList ? [...programList?.map((program) => program?.programDetails?.programName)] : []}
                sx={{ width: 300, borderRadius: "10px" }}
                renderInput={(params) => (
                  <TextField {...params} />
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
                onChange={(event, details) => {
                  const selectedIndex = details
                    ? getDurationOptions().indexOf(details)
                    : -1;
                  console.log(selectedIndex, "thhthtthh")

                  setSelectedDurationIndex(selectedIndex);
                }}
                onInputChange={(event, newInputValue) => {
                  console.log(newInputValue, "newINputr")
                  setProgramDuration(newInputValue);
                }}
                id="controllable-states-demo"
                options={getDurationOptions()}
                sx={{ width: 300, borderRadius: "10px" }}
                renderInput={(params) => (
                  <TextField  {...params} />
                )}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#4479CE]">Tuition Fee</p>
          <input
            type="number"
            value={programFee}
            placeholder="$ 1200"
            min={0}
            onChange={(e) => setProgramFee(parseInt(e.target.value))}
            className="sm:w-[350px] w-[300px] p-3 border-2 rounded-2xl border-[#E6E6E6]"
          />
        </div> 
      </div>
    </div>
  );
};

export default ProgramDetailsTab;