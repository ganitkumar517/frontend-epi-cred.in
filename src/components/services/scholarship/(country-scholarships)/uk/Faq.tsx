import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import FaqAccordion from '../../../common/FaqServices';

const tableData = [
  {
    name: 'Chevening Scholarships',
    institutes: 'Most UK universities',
    funding: 'Full tuition, living allowance, travel, and additional grants',
    eligibility: 'Indian citizenship, UG degree, 2+ years of work experience',
    timeline: 'August to November (annually)',
    moreInfo: 'https://www.chevening.org',
    moreInfoText: 'chevening.org ',
  },
  {
    name: 'Commonwealth Scholarships',
    institutes: 'Many top UK universities',
    funding: 'Tuition, airfare, and living expenses',
    eligibility: 'Indian citizenship, UG with 60%, financial need',
    timeline: 'Varies (announced annually)',
    moreInfo: 'https://cscuk.fcdo.gov.uk',
    moreInfoText: 'cscuk.fcdo.gov.uk ',
  },
  {
    name: 'GREAT Scholarships India',
    institutes: 'University of Edinburgh, Manchester, Bath, etc.',
    funding: '£10,000 toward tuition fees',
    eligibility: 'Indian citizenship, UG degree, English proficiency',
    timeline: 'Open for 2025–26',
    moreInfo: 'https://www.britishcouncil.in/study-uk/scholarships/great-scholarships',
    moreInfoText: 'British Council ',
  },
  {
    name: 'British Council Scholarships for Women in STEM',
    institutes: 'Leading STEM universities in the UK',
    funding: 'Full tuition, stipend, visa, travel, and health coverage',
    eligibility: 'Indian women in STEM, financial need',
    timeline: 'Annual (Check updates)',
    moreInfo: 'https://www.britishcouncil.in/study-uk/scholarships/women-in-stem',
    moreInfoText: 'Women in STEM ',
  },
  {
    name: 'Charles Wallace India Trust Scholarships',
    institutes: 'Cultural and research institutions in the UK',
    funding: 'Living expenses and accommodation',
    eligibility: 'Indian citizen, aged 25–38, professional experience in arts or heritage fields',
    timeline: 'Announced annually',
    moreInfoText: 'CWIT Info ',
    moreInfo: 'https://www.britishcouncil.in/study-uk/scholarships/charles-wallace-india-trust-scholarships',
  },
  {
    name: 'Felix Scholarships',
    institutes: 'Oxford, Reading, SOAS',
    funding: 'Full tuition, living expenses, and return airfare',
    eligibility: 'Indian citizen, 1st class UG degree, financially underprivileged',
    timeline: 'Depends on university',
    moreInfoText: 'felixscholarship.org ',
    moreInfo: 'https://www.felixscholarship.org/',
  },
];

const faqLeap = [
  {
    question: "What are the eligibility criteria for the CWIT scholarship?",
    answer:
      <div>
        The eligibility criteria for the CWIT scholarship are as follows: <br />
        → Indian citizenship and reside in India.<br />
        → Must hold an English proficiency certificate like IELTS, TOEFL, or equivalent.<br />
        → Age between 25 and 38.<br />
        → Must hold an undergraduate degree, diploma, or a professional qualification in a relevant specialization.<br />
        → Must not have received a CWIT grant within the last five years.
      </div>
    ,
  },
  {
    question: "Can Indian students apply for multiple UK scholarships simultaneously?",
    answer: "Yes, students can apply for multiple scholarships. However, if the scholarships cover similar expenses, you will typically need to accept only one.",
  },
  {
    question: "Is IELTS required for France? ",
    answer:
      "If you're applying to an English-taught program, many French universities require proof of English proficiency. IELTS, TOEFL, or other tests like PTE may be accepted. ",
  },
  {
    question: "What are the eligibility criteria for the Great UK scholarship?",
    answer:
      <div>
        Check out the eligibility criteria for the GREAT scholarship here: <br />
        → Indian citizenship. <br />
        → Must hold an Undergraduate degree. <br />
        → Meet English language proficiency tests like IELTS, TOEFL, or equivalent.
      </div>,
  },
  {
    question: "Are there any specialized criteria for scholarships for Indian students?",
    answer:
      " Yes, certain scholarships are designed for specific fields of study. For example, the British Council Scholarships for Women in STEM focus on science, technology, engineering, and mathematics.",
  },
  {
    question: "What are the top 5 UK scholarships for Indian students? ",
    answer:
      <div>
        <TableContainer className='!rounded-none' component={Paper}>
          <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table" className='!font-sarabun'>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#640075' }}>
                {['Scholarship Name ', 'Top Institutes Covered', 'Funding/Amount', 'Eligibility', 'Application Timeline ', 'More Info '].map(
                  (header, index) => (
                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun'>
                      {header}
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                >
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='!font-sarabun'>{row.name}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun'>{row.institutes}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun'>{row.funding}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun'>{row.eligibility}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun'>{row.timeline}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='!font-sarabun'>  <a href={row.moreInfo} target="_blank" rel="noopener noreferrer" className="text-[#4479CE] hover:underline">{row.moreInfoText}</a></TableCell>

                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>,
  },

  {
    question: "Is the Chevening scholarship fully funded?",
    answer:
      "Yes, it covers tuition, living expenses, travel, and other benefits. ",
  },
  {
    question: "What are the top 5 UK universities that come under commonwealth scholarship ?",
    answer:
      <div>
        Here is the list of top 5 UK universities that come under commonwealth Scholarship. <br />
        → University of Oxford <br />
        → University of Cambridge <br />
        → University of Edinburgh <br />
        → University of Manchester <br />
        → King’s College London
      </div>,
  },
  {
    question: "These scholarships are only valid for UK universities?",
    answer:
      "Yes, the Commonwealth scholarship is only valid to UK colleges/ universities with specific programs. You can check out the commonwealth website for more info.",
  },
];





const FaqPage = () => {
  return (
    <div className="my-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>
      <FaqAccordion data={faqLeap} />
    </div>
  );
};

export default FaqPage;
