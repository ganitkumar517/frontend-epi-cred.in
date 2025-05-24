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
  const [expanded, setExpanded] = React.useState<string | true>(true);

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : true);
  };

  React.useEffect(() => {
    setExpanded(true);
  }, [data]);

  return (
    <div className="flex flex-col gap-7 w-full  ">
      {data?.map((item: Faq, index: number) => (
        <Accordion
          disableGutters
          elevation={0}
          style={{ transition: "all 1000ms ease" }}
          key={index}
          expanded={expanded === `panel${index}`}
          onChange={handleChange(`panel${index}`)}
          className={`px-4 py-[4px] border border-secondary-50   w-full`}
        >
          <AccordionSummary
            aria-controls={`panel${index}bh-content`}
            id={`panel${index}bh-header`}
            sx={{
              borderBottom: expanded === `panel${index}` ? '1px solid #e6e6e6' : 'none',
              display: 'flex',
              alignItems: 'start',
              justifyContent: 'space-between',
            }}
            className='border border-secondary-50'
          >
            <Typography variant='h3'
              className={`${expanded === `panel${index}` ? "!font-bold" : "font-normal"} text-[#3A3A3A] !text-sm !font-sarabun`}
              sx={{ width: "100%", flexShrink: 0 }}
            >
              {item.question}
            </Typography>
            <span className="text-xl font-bold pr-2">
              {expanded === `panel${index}` ? <RemoveIcon /> : <AddIcon />}
            </span>
          </AccordionSummary>
          <AccordionDetails>
            <Typography className="text-[#3A3A3A] !font-sarabun  !text-sm">
              {item.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}

export default FAQAccordion;
