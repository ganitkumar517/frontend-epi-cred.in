'use client'
import * as React from 'react';
import { styled } from "@mui/material/styles";
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface Faq {
  question: string,
  answer: string,
}

interface FAQAccordion {
  data: any;
}
const FAQAccordion: React.FC<FAQAccordion> = ({ data }) => {
  const [expanded, setExpanded] = React.useState<string | false>(false);

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  React.useEffect(() => {
    setExpanded(false);
  }, [data])
  return (
    <div className="flex flex-col gap-7">
      {data?.map((item: Faq, index: number) => (
        <Accordion
          disableGutters
          elevation={0}
          style={{ transition: "all 1000ms ease" }}
          key={index}
          expanded={expanded === `panel${index}`}
          onChange={handleChange(`panel${index}`)}
          className={` rounded-lg py-[7px] border border-secondary-50 xl:w-[700px] lg:w-[700px] w-full`}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`panel${index}bh-content`}
            id={`panel${index}bh-header`}
            sx={{
              borderBottom: expanded === `panel${index}` ? '1px solid #e6e6e6' : 'none'
            }}
            className=' wow animate__animated animate__fadeInUp'
          >
            <Typography
              className={`${expanded === `panel${index}` ? "!font-bold" : "font-normal"} text-[#3A3A3A] !font-sarabun `}
              sx={{ width: "100%", flexShrink: 0 }}
            >
              {item.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails >
            <Typography className="text-[#3A3A3A] !font-sarabun  wow animate__animated animate__fadeInUp  ">{item.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
export default FAQAccordion;