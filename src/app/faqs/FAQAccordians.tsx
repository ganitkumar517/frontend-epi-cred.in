'use client';
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add'; // Import AddIcon
import RemoveIcon from '@mui/icons-material/Remove'; // Import RemoveIcon

interface Faq {
  question: string;
  answer: string;
}

interface FAQAccordion {
  data: Faq[];
}

const FAQAccordion: React.FC<FAQAccordion> = ({ data }) => {
  const [expanded, setExpanded] = React.useState<string | false>(false);

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  React.useEffect(() => {
    setExpanded(false);
  }, [data]);

  return (
    <div className="flex flex-col gap-7 w-full px-4 md:px-24">
      {data?.map((item: Faq, index: number) => (
        <Accordion
          disableGutters
          elevation={0}
          style={{ transition: "all 1000ms ease" }}
          key={index}
          expanded={expanded === `panel${index}`}
          onChange={handleChange(`panel${index}`)}
          className={`px-4 py-[7px] border-b border-secondary-50   w-full`}
        >
          <AccordionSummary
            aria-controls={`panel${index}bh-content`}
            id={`panel${index}bh-header`}
            sx={{
              borderBottom: expanded === `panel${index}` ? '' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            className='wow animate__animated animate__fadeInUp'
          >
            <Typography
              className={`${expanded === `panel${index}` ? "!font-bold" : "font-normal"} text-[#3A3A3A] text-[22px] !font-sarabun`}
              sx={{ width: "100%", flexShrink: 0 }}
            >
              {item.question}
            </Typography>
            <span className="text-xl font-bold pr-2">
              {expanded === `panel${index}` ? <RemoveIcon /> : <AddIcon />}
            </span>
          </AccordionSummary>
          <AccordionDetails>
            <Typography className="text-[#3A3A3A] !font-sarabun wow animate__animated animate__fadeInUp">
              {item.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}

export default FAQAccordion;
