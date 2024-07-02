'use client'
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
import { useStudyAbroadCalculatorMutation } from "../store/Api";

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
    [`&.${stepConnectorClasses.alternativeLabel}`]: {
        top: 22,
    },
    [`&.${stepConnectorClasses.active}`]: {
        [`& .${stepConnectorClasses.line}`]: {
            backgroundImage:
                "linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)",
        },
    },
    [`&.${stepConnectorClasses.completed}`]: {
        [`& .${stepConnectorClasses.line}`]: {
            backgroundImage:
                "linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)",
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
            "linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)",
        boxShadow: "0 4px 10px 0 rgba(0,0,0,.25)",
    }),
    ...(ownerState.completed && {
        backgroundImage:
            "linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)",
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

const steps = ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5", "Step 6", "Step 7", "Step 8"];

const StepContent = ({ step, setProgramListPayload, programListPayload, setPayload, costData }: { step: number, setProgramListPayload: any, programListPayload: any, setPayload: any, costData: any }) => {
    switch (step) {
        case 0:
            return <UniversityTab setProgramListPayload={setProgramListPayload} />;
        case 1:
            return <ProgramDetailsTab setProgramListPayload={setProgramListPayload} programListPayload={programListPayload} costData={costData} />;
        case 2:
            return <AccommodationTab setPayload={setPayload} costData={costData} />;
        case 3:
            return <FoodTab setPayload={setPayload} costData={costData} />;
        case 4:
            return <TransportationTab setPayload={setPayload} costData={costData} />;
        case 5:
            return <MiscellaneousTab setPayload={setPayload} costData={costData} />;
        case 6:
            return <OthersTab setPayload={setPayload} costData={costData} />;
        case 7:
            return <FinalTab costData={costData} step={step + 1} />;
        default:
            return null;
    }
};

export default function Wizard() {
    const [activeStep, setActiveStep] = React.useState(0);
    const [programListPayload, setProgramListPayload] = React.useState({});
    const [payload, setPayload] = React.useState<any>({ other: null });
    const [calculateCost, { isLoading }] = useStudyAbroadCalculatorMutation<any>();
    const [costData, setCostData] = React.useState<any>(null);


    React.useEffect(() => {
        if (payload && payload.other !== null || !!programListPayload.branchName) {
            calculateCost({ programDetail: programListPayload, countryName: programListPayload.countryName, ...payload })
                .then((res) => setCostData(res))
                .catch((err) => console.log(err));
            console.log(payload);
        }
    }, [payload, programListPayload.branchName, programListPayload.programFee]);

    const handleNext = () => {
        if (activeStep < steps.length - 1) {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
        if (activeStep == 6) {
            console.log("moved to apply for loan");
        }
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
        <div className="bg-[#FAFBFB] py-14 px-40 ml-28 mr-12">
            <Stack sx={{ width: "100%" }} spacing={4}>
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
                                    cursor: 'pointer',
                                }}
                            >
                                {label}
                            </StepLabel>
                        </Step>
                    ))}
                </Stepper>
                <div className="px-24">
                    <StepContent step={activeStep} setProgramListPayload={setProgramListPayload} programListPayload={programListPayload} setPayload={setPayload} costData={costData} />
                </div>
                <Stack direction="row" spacing={2} className="px-24">
                    <Button
                        color="inherit"
                        onClick={handleBack}
                        variant="outlined"
                        className={`border border-primary-300 rounded-10 text-primary-300 ${activeStep === 0 ? 'hidden' : ''}`}
                    >
                        <ArrowLeftIcon />
                    </Button>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleNext}
                        // disabled={activeStep === steps.length - 1}
                        className="bg-primary-300 rounded-10 flex items-center gap-2 py-2 px-5"
                    >
                        {activeStep === steps.length - 1 ? "Apply For Loan " : "Next"}
                        <ArrowRightIcon />
                    </Button>
                </Stack>
            </Stack>
        </div>
    );
}
