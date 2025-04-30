"use client";
import * as React from "react";
import { styled } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Check from "@mui/icons-material/Check";
import ArrowRightIcon from "@mui/icons-material/ArrowForward";
import ArrowLeftIcon from "@mui/icons-material/ArrowBack";

import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import { StepIconProps } from "@mui/material/StepIcon";
import Button from "@mui/material/Button";
import AccommodationTab from "./AccommodationTab";
import FoodTab from "./FoodTab";
import TransportationTab from "./TransportationTab";
import MiscellaneousTab from "./MiscellaneousTab";
import FinalTab from "./FinalTab";
import UniversityTab from "./UniversityTab";
import ProgramDetailsTab from "./ProgramDetailsTab";
import OthersTab from "./OthersTab";
import { useStudyAbroadCalculatorMutation } from "@/store/api/toolsApi";
import MobileCalculatorDialogue from "./MobileCalculatorDialogue";
import PersonalInfoTab from "./PersonalInfoTab";

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        "linear-gradient(90deg, #DA00FF 0%, #4479CE 100%)",
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        "linear-gradient(90deg, #DA00FF 0%, #4479CE 100%)",
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor:
      theme.palette.mode === "dark" ? theme.palette.grey[800] : "#eaeaf0",
    borderRadius: 1,
  },
}));

const ColorlibStepIconRoot = styled("div")<{
  ownerState: { completed?: boolean; active?: boolean };
}>(({ theme, ownerState }) => ({
  backgroundColor:
    theme.palette.mode === "dark" ? theme.palette.grey[700] : "#ccc",
  zIndex: 1,
  color: "#fff",
  width: 50,
  height: 50,
  display: "flex",
  borderRadius: "50%",
  justifyContent: "center",
  alignItems: "center",
  ...(ownerState.active && {
    backgroundImage:
      "linear-gradient(90deg, #DA00FF 0%, #4479CE 100%)",
    boxShadow: "0 4px 10px 0 rgba(0,0,0,.25)",
  }),
  ...(ownerState.completed && {
    backgroundImage:
      "linear-gradient(90deg, #DA00FF 0%, #4479CE 100%)",
  }),
}));

function ColorlibStepIcon(props: StepIconProps) {
  const { active, completed, className, icon } = props;

  const icons: { [index: string]: React.ReactElement } = {
    1: <span>1</span>,
    2: <span>2</span>,
    3: <span>3</span>,
    4: <span>4</span>,
    5: <span>5</span>,
    6: <span>6</span>,
    7: <span>7</span>,
    8: <Check />,
  };

  return (
    <ColorlibStepIconRoot
      ownerState={{ completed, active }}
      className={className}
    >
      {icons[String(icon)]}
    </ColorlibStepIconRoot>
  );
}

const steps = [
  "Step 1",
  "Step 2",
  "Step 3",
  "Step 4",
  "Step 5",
  "Step 6",
  "Step 7",
  "Result"

];

const StepContent = ({
  step,
  setProgramListPayload,
  programListPayload,
  setPayload,
  costData,
  payload,
  setIsNextEnabled
}: {
  step: number;
  setProgramListPayload: any;
  programListPayload: any;
  setPayload: any;
  costData: any;
  payload: any;
  setIsNextEnabled:any
}) => {
  switch (step) {
    case 0:
      return<PersonalInfoTab
                setProgramListPayload={setProgramListPayload}
                programListPayload={programListPayload}
                setIsNextEnabled={setIsNextEnabled}
              />
    case 1:
      return <UniversityTab setProgramListPayload={setProgramListPayload} setIsNextEnabled={setIsNextEnabled} />;
    case 2:
      return (
        <ProgramDetailsTab
          setProgramListPayload={setProgramListPayload}
          programListPayload={programListPayload}
          costData={costData}
        />
      );
    case 3:
      return <AccommodationTab setPayload={setPayload} payload={payload} costData={costData} />;
    case 4:
      return <FoodTab setPayload={setPayload} payload={payload} costData={costData} />;
    case 5:
      return <TransportationTab setPayload={setPayload} payload={payload} costData={costData} />;
    case 6:
      return <MiscellaneousTab setPayload={setPayload} payload={payload} costData={costData} />;
    // case 6:
    //   return <OthersTab setPayload={setPayload} costData={costData} />;
    case 7:
      return <FinalTab costData={costData} programListPayload={programListPayload} step={step + 1} />;
    default:
      return null;
  }
};

export default function Wizard() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [isNextEnabled, setIsNextEnabled] = React.useState(false);
  const [programListPayload, setProgramListPayload] = React.useState<{
    countryName?: string;
    universityName?: string;
    branchName?: string;
    countryId?: string;
    universityId?: string;
    programFee?: number;
    name?: string;
    email?: string;
    mobileNumber?: string;
    countryCode?: string;
  }>({});
  const [payload, setPayload] = React.useState<any>({ other: null });
  const [calculateCost, { isLoading }] =
    useStudyAbroadCalculatorMutation<any>();
  const [costData, setCostData] = React.useState<any>(null);
  const stepComponentRef = React.useRef<HTMLDivElement>(null);


  React.useEffect(() => {
    // Scroll to the current step component when the page is rendered for the first time
    if (stepComponentRef.current) {
      const elementPosition = stepComponentRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 120; // 100px margin from top

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, []); // Empty dependency array to run only on the first render



  React.useEffect(() => {
    if (
      (payload && payload.other !== null) ||
      !!programListPayload.branchName
    ) {

      calculateCost({
        ...programListPayload,
        countryName: programListPayload.countryName,
        ...payload,
      })
        .then((res: any) => setCostData(res?.data))
        .catch((err: any) => console.log(err));

    }
  }, [payload, programListPayload.branchName, programListPayload.programFee]);

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
    if (activeStep == 6) {

    }

    setTimeout(() => {
      if (stepComponentRef.current) {
        const elementPosition = stepComponentRef.current.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - 50; // 100px margin from top

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep((prevActiveStep) => prevActiveStep - 1);
    }
  };

  const handleStep = (step: number) => {
    if (step <= activeStep) {
      setActiveStep(step);
    }
  };
  return (
    <div className="bg-white py-14 lg:pr-40  xl:ml-28 md:ml-20  ml-5  lg:ml-12 mr-12" ref={stepComponentRef}>
      <Stack sx={{ width: "100%" }} spacing={4}>
        <div className="md:w-[550px] xl:w-full lg:w-[730px]  hidden sm:block ">
          <Stepper
            alternativeLabel
            activeStep={activeStep}
            connector={<ColorlibConnector />}
          >
            {steps.map((label, index) => (
              <Step key={label} onClick={() => handleStep(index)}>
                <StepLabel
                  StepIconComponent={ColorlibStepIcon}
                  style={{
                    color:
                      activeStep === index
                        ? "rgb(233,64,87)"
                        : "rgba(0, 0, 0, 0.649)",
                    cursor: "pointer",
                  }}
                >
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>

        </div>
        <div className="lg:px-20 pl-9 sm:px-12 md:pl-0">
          <StepContent
            step={activeStep}
            setProgramListPayload={setProgramListPayload}
            programListPayload={programListPayload}
            setPayload={setPayload}
            costData={costData}
            payload={payload}
            setIsNextEnabled={setIsNextEnabled}
          />
        </div>
        <div className="lg:hidden block">
          < MobileCalculatorDialogue isDisabled={!isNextEnabled} costData={costData?.data} activeStep={activeStep} handleBack={handleBack} handleNext={handleNext} steps={steps} step={0} />
        </div>
        <div className="hidden lg:block">

          <Stack direction="row" spacing={2} className="lg:px-24 pt-20 flex justify-center items-center lg:justify-start">
            <Button
              color="inherit"
              onClick={handleBack}
              variant="outlined"
              className={`border border-gradient rounded-10 text-gradient text-gradient ${activeStep === 0 ? "hidden" : ""
                }`}
            >
              <ArrowLeftIcon />
            </Button>
            <Button
             disabled={!isNextEnabled}
              variant="contained"
              color="primary"
              onClick={handleNext}
              // disabled={activeStep === steps.length - 1}
              className={`${!isNextEnabled ? "bg-slate-300 cursor-not-allowed" : "bg-custom-effect shin cursor-pointer"} text-white rounded-10 flex items-center gap-2 py-2 px-5`}
            >
              {activeStep === steps.length - 1 ? "Apply For Loan " : "Next"}
              <ArrowRightIcon />
            </Button>
          </Stack>
        </div>
      </Stack>
    </div>
  );
}
