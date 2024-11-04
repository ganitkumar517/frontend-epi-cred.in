const insuranceData = [
  {
    countryName : "Australia",
    about : "Overseas Student Health Cover (OSHC) is compulsory for the students planning to study in Australia. It covers doctor visits, hospital stays, and prescription medications. OSHC plans vary based on insurance providers, and students must hold insurance for the duration of their study in Australia. At EpiCred, we understand that studying abroad is not an easy journey. Having the right insurance can help you provide the safety and protection without thinking about finances. Our insurance team helps students find the most affordable and customised plans that suit the needs of individual student. We compare different options from reliable and trusted companies, so that every student can get the best deal without searching multiple options themselves and can focus on their studies. ",
    insuranceProvider : "CBHS, AHM, Nib, Allianz Care, Medibank, and Bupa ",
   companies: [
    {
      name : "AHM",
      logo : "/services/ahs-logo.svg",
      content: [
        {
          name : "Student Health Cover",
          tableContent : [
            {
              headerName: "Approved Insurer for Visa",
              context: "Immigration Approved"
            },
            {
              headerName : "Policy Certificate",
              context : "Delivered instantly"
            }
          ]
        },
        {
          name : "Out of Hospital Medical Services",
          tableContent : [
            {
              headerName: "Doctor Visits",
              context: "General Practitioner (GP) consultations"
            },
            {
              headerName: "Pathology (blood tests etc)",
              context: "85% of the MBS fee"
            },
            {
              headerName: "Radiology (e.g. x-ray, scans)",
              context: "85% of the MBS fee"
            },
            {
              headerName: "Specialist consultations",
              context: "85% of the MBS fee"
            }
          ]
        },
        {
          name: "In-Hospital Medical Services",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of the cost of overnight and same-day accommodation in a shared or private room"
            },
            {
              headerName: "Private Hospital",
              context: "100% of the charges for all insurable costs raised by a partner private hospital with a minimum of shared ward accommodation"
            },
            {
              headerName: "Private Room",
              context: "Yes if available"
            }
          ]
        },
        {
          name: "Accident and Emergency Department Facility Fees",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of charges raised by the Public hospital for attending their accident and emergency department"
            },
            {
              headerName: "Contracted Private hospitals",
              context: "100% of any facility fee charged by the contracted private hospital for attending their accident and emergency department"
            },
            {
              headerName: "Non-contract Private hospitals",
              context: "100% of any facility fee charged by the non-contracted private hospital for attending their accident and emergency department"
            }
          ]
        },
        {
          name: "Other Coverage",
          tableContent: [
            {
              headerName: "Ambulance services",
              context: "Check"
            },
            {
              headerName: "Surgically implanted prostheses and other items included on the Federal Government's prostheses List",
              context: "100% of the benefit as listed in the Australian Government’s Prostheses List"
            },
            {
              headerName: "MRI's",
              context: "Check"
            },
            {
              headerName: "Prescription medicines",
              context: "Maximum benefit of $50 per prescribed item"
            }
          ]
        },
        {
          name: "Waiting Periods",
          tableContent: [
            {
              headerName: "Psychiatric Conditions",
              context: "2 months"
            },
            {
              headerName: "Pregnancy and birth related services",
              context: "12 months"
            },
            {
              headerName: "Other pre-existing conditions",
              context: "12 months"
            }
          ]
        },
        {
          name: "Refund Policy",
          tableContent: [
            {
              headerName: "Refund Policy",
              context: "Limited refund admin fee may apply. Refunds should be requested by phone."
            }
          ]
        }
      ]
    },
    {
      name: "Allianz",
      logo : "/services/allianz-logo.svg",
      content: [
        {
          name: "Student Health Cover",
          tableContent: [
            {
              headerName: "Approved Insurer for Visa",
              context: "Immigration Approved"
            },
            {
              headerName: "Policy Certificate",
              context: "Delivered instantly"
            }
          ]
        },
        {
          name: "Out of Hospital Medical Services",
          tableContent: [
            {
              headerName: "Doctor Visits",
              context: "100% of the MBS fee"
            },
            {
              headerName: "Pathology (blood tests etc)",
              context: "85% of the MBS fee"
            },
            {
              headerName: "Radiology (e.g. x-ray, scans)",
              context: "85% of the MBS fee"
            },
            {
              headerName: "Specialist consultations",
              context: "85% of the MBS fee"
            }
          ]
        },
        {
          name: "In-Hospital Medical Services",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of the cost of overnight and same-day accommodation in a shared or private room"
            },
            {
              headerName: "Private Hospital",
              context: "100% of the charges for all insurable costs raised by a partner private hospital with a minimum of shared ward accommodation"
            },
            {
              headerName: "Private Room",
              context: "Yes if available"
            }
          ]
        },
        {
          name: "Accident and Emergency Department Facility Fees",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of charges raised by the Public hospital for attending their accident and emergency department"
            },
            {
              headerName: "Contracted Private hospitals",
              context: "100% of any facility fee charged by the contracted private hospital for attending their accident and emergency department"
            },
            {
              headerName: "Non-contract Private hospitals",
              context: "May not cover the full cost of your hospitalization."
            }
          ]
        },
        {
          name: "Other Coverage",
          tableContent: [
            {
              headerName: "Ambulance services",
              context: "Check"
            },
            {
              headerName: "Surgically implanted prostheses and other items included on the Federal Government's prostheses List",
              context: "100% of the benefit as listed in the Australian Government’s Prostheses List"
            },
            {
              headerName: "MRI's",
              context: "Check"
            },
            {
              headerName: "Prescription medicines",
              context: "Maximum benefit of $50 per prescribed item"
            }
          ]
        },
        {
          name: "Waiting Periods",
          tableContent: [
            {
              headerName: "Psychiatric Conditions",
              context: "2 months"
            },
            {
              headerName: "Pregnancy and birth related services",
              context: "12 months"
            },
            {
              headerName: "Other pre-existing conditions",
              context: "12 months"
            }
          ]
        },
        {
          name: "Refund Policy",
          tableContent: [
            {
              headerName: "Refund Policy",
              context: "Can be applied through Allianz online membership account and app for free."
            }
          ]
        }
      ]
    },
    {
      name: "Bupa",
      logo : "/services/bupa.svg",
      content: [
        {
          name: "Student Health Cover",
          tableContent: [
            {
              headerName: "Approved Insurer for Visa",
              context: "Immigration Approved"
            },
            {
              headerName: "Policy Certificate",
              context: "Delivered instantly"
            }
          ]
        },
        {
          name: "Out of Hospital Medical Services",
          tableContent: [
            {
              headerName: "Doctor Visits",
              context: "100% of the MBS fee"
            },
            {
              headerName: "Pathology (blood tests etc)",
              context: "85% of the MBS fee"
            },
            {
              headerName: "Radiology (e.g. x-ray, scans)",
              context: "100% of the MBS fee"
            },
            {
              headerName: "Specialist consultations",
              context: "85% of the MBS fee"
            }
          ]
        },
        {
          name: "In-Hospital Medical Services",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of the cost of overnight and same-day accommodation in a shared or private room"
            },
            {
              headerName: "Private Hospital",
              context: "100% of the charges for all insurable costs raised by a partner private hospital with a minimum of shared ward accommodation"
            },
            {
              headerName: "Private Room",
              context: "Yes if available"
            }
          ]
        },
        {
          name: "Accident and Emergency Department Facility Fees",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of charges raised by the Public hospital for attending their accident and emergency department"
            },
            {
              headerName: "Contracted Private hospitals",
              context: "100% of any facility fee charged by the contracted private hospital for attending their accident and emergency department"
            },
            {
              headerName: "Non-contract Private hospitals",
              context: "100% of any facility fee charged by the non-contracted private hospital for attending their accident and emergency department"
            }
          ]
        },
        {
          name: "Other Coverage",
          tableContent: [
            {
              headerName: "Ambulance services",
              context: "Check"
            },
            {
              headerName: "Surgically implanted prostheses and other items included on the Federal Government's prostheses List",
              context: "100% of the benefit as listed in the Australian Government’s Prostheses List"
            },
            {
              headerName: "MRI's",
              context: "Check"
            },
            {
              headerName: "Prescription medicines",
              context: "Maximum benefit of $50 per prescribed item"
            }
          ]
        },
        {
          name: "Waiting Periods",
          tableContent: [
            {
              headerName: "Psychiatric Conditions",
              context: "0 months"
            },
            {
              headerName: "Pregnancy and birth related services",
              context: "12 months"
            },
            {
              headerName: "Other pre-existing conditions",
              context: "12 months"
            }
          ]
        },
        {
          name: "Refund Policy",
          tableContent: [
            {
              headerName: "Refund Policy",
              context: "Can be applied through Bupa online membership account and for free."
            }
          ]
        }
      ]
    },
    {
      name: "Medibank",
      logo : "/services/medi-bank.svg",
      content: [
        {
          name: "Student Health Cover",
          tableContent: [
            {
              headerName: "Approved Insurer for Visa",
              context: "Immigration Approved"
            },
            {
              headerName: "Policy Certificate",
              context: "Delivered instantly"
            }
          ]
        },
        {
          name: "Out of Hospital Medical Services",
          tableContent: [
            {
              headerName: "Doctor Visits",
              context: "100% of the MBS fee"
            },
            {
              headerName: "Pathology (blood tests etc)",
              context: "85% of the MBS fee"
            },
            {
              headerName: "Radiology (e.g. x-ray, scans)",
              context: "85% of the MBS fee"
            },
            {
              headerName: "Specialist consultations",
              context: "85% of the MBS fee"
            }
          ]
        },
        {
          name: "In-Hospital Medical Services",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of the cost of overnight and same-day accommodation in a shared or private room"
            },
            {
              headerName: "Private Hospital",
              context: "100% of the charges for all insurable costs raised by a partner private hospital with a minimum of shared ward accommodation"
            },
            {
              headerName: "Private Room",
              context: "Yes if available"
            }
          ]
        },
        {
          name: "Accident and Emergency Department Facility Fees",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of charges raised by the Public hospital for attending their accident and emergency department"
            },
            {
              headerName: "Contracted Private hospitals",
              context: "100% of any facility fee charged by the contracted private hospital for attending their accident and emergency department"
            },
            {
              headerName: "Non-contract Private hospitals",
              context: "100% of any facility fee charged by the non-contracted private hospital for attending their accident and emergency department"
            }
          ]
        },
        {
          name: "Other Coverage",
          tableContent: [
            {
              headerName: "Ambulance services",
              context: "Check"
            },
            {
              headerName: "Surgically implanted prostheses and other items included on the Federal Government's prostheses List",
              context: "100% of the benefit as listed in the Australian Government’s Prostheses List"
            },
            {
              headerName: "MRI's",
              context: "Check"
            },
            {
              headerName: "Prescription medicines",
              context: "Maximum benefit of $50 per prescribed item"
            }
          ]
        },
        {
          name: "Waiting Periods",
          tableContent: [
            {
              headerName: "Psychiatric Conditions",
              context: "2 months"
            },
            {
              headerName: "Pregnancy and birth related services",
              context: "12 months"
            },
            {
              headerName: "Other pre-existing conditions",
              context: "12 months"
            }
          ]
        },
        {
          name: "Refund Policy",
          tableContent: [
            {
              headerName: "Refund Policy",
              context: "Limited refund admin fee may apply. Refunds should be requested by phone."
            }
          ]
        }
      ]
    },
    {
      name: "NIB",
      logo : "/services/nib.svg",
      content: [
        {
          name: "Student Health Cover",
          tableContent: [
            {
              headerName: "Approved Insurer for Visa",
              context: "Immigration Approved"
            },
            {
              headerName: "Policy Certificate",
              context: "Delivered instantly"
            }
          ]
        },
        {
          name: "Out of Hospital Medical Services",
          tableContent: [
            {
              headerName: "Doctor Visits",
              context: "100% of the MBS fee"
            },
            {
              headerName: "Pathology (blood tests etc)",
              context: "85% of the MBS fee"
            },
            {
              headerName: "Radiology (e.g. x-ray, scans)",
              context: "100% of the MBS fee"
            },
            {
              headerName: "Specialist consultations",
              context: "85% of the MBS fee"
            }
          ]
        },
        {
          name: "In-Hospital Medical Services",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of the cost of overnight and same-day accommodation in a shared or private room"
            },
            {
              headerName: "Private Hospital",
              context: "100% of the charges for all insurable costs raised by a partner private hospital with a minimum of shared ward accommodation"
            },
            {
              headerName: "Private Room",
              context: "Yes if available"
            }
          ]
        },
        {
          name: "Accident and Emergency Department Facility Fees",
          tableContent: [
            {
              headerName: "Public Hospital",
              context: "100% of charges raised by the Public hospital for attending their accident and emergency department"
            },
            {
              headerName: "Contracted Private hospitals",
              context: "100% of any facility fee charged by the contracted private hospital for attending their accident and emergency department"
            },
            {
              headerName: "Non-contract Private hospitals",
              context: "100% of any facility fee charged by the non-contracted private hospital for attending their accident and emergency department"
            }
          ]
        },
        {
          name: "Other Coverage",
          tableContent: [
            {
              headerName: "Ambulance services",
              context: "Check"
            },
            {
              headerName: "Surgically implanted prostheses and other items included on the Federal Government's prostheses List",
              context: "100% of the benefit as listed in the Australian Government’s Prostheses List"
            },
            {
              headerName: "MRI's",
              context: "Check"
            },
            {
              headerName: "Prescription medicines",
              context: "Maximum benefit of $50 per prescribed item"
            }
          ]
        },
        {
          name: "Waiting Periods",
          tableContent: [
            {
              headerName: "Psychiatric Conditions",
              context: "0 months"
            },
            {
              headerName: "Pregnancy and birth related services",
              context: "12 months"
            },
            {
              headerName: "Other pre-existing conditions",
              context: "12 months"
            }
          ]
        },
        {
          name: "Refund Policy",
          tableContent: [
            {
              headerName: "Refund Policy",
              context: "Can be applied through NIB online membership account and app for free."
            }
          ]
        }
      ]
    }
  ],
  },
  {
    countryName : "USA",
    about : "Health insurance in the U.S. is essential due to the high cost of medical services. International students mandatorily require either private insurance or university-sponsored plans. Coverage must meet the criteria of university and visa requirements. At EpiCred, we understand that studying abroad is not an easy journey. Having the right insurance can help you provide the safety and protection without thinking about finances. Our insurance team helps students find the most affordable and customised plans that suit the needs of individual student. We compare different options from reliable and trusted companies, so that every student can get the best deal without searching multiple options themselves and can focus on their studies. ",
    insuranceProvider : " Tata AIG , Bajaj Alliance ,Niva Bupa ,HDFC Ergo ,Royal Sundaram ,Star Health  ",
    companies : [
      {
      name: "Bajaj Allianz",
      logo : "/services/bajaj-allianz.svg",
      content: [
        {
          name: "Repatriation",

          tableContent: [
            {
              headerName: "",
              context: "Included under Medical Expenses"
            }
          ]
        },
        {
          name: "Medical Evacuation",
          tableContent: [
            {
              headerName: "",
              context: "Included under Medical Expenses"
            }
          ]
        },
        {
          name: "Dental Treatment",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500 included in medical expenses (Deductible - $100)"
            }
          ]
        },
        {
          name: "Pre-existing conditions cover",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Maternity Benefit",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Treatment for mental and nervous disorders",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Accidental Death and Dismemberment / Personal Accident",
          tableContent: [
            {
              headerName: "",
              context: "Up to $25,000 (only 50% of the sum assured if insured is below 18 years)"
            }
          ]
        },
        {
          name: "Baggage Loss",
          tableContent: [
            {
              headerName: "",
              context: "Up to $1,000 Per baggage maximum 50% and per item in the baggage maximum 10% (Deductible - $100)"
            }
          ]
        },
        {
          name: "Bail Bond",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500 (Deductible - $50)"
            }
          ]
        },
        {
          name: "Sponsor Protection",
          tableContent: [
            {
              headerName: "",
              context: "Up to $10,000"
            }
          ]
        },
        {
          name: "Study Interruption",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        }
      ]
    },
    {
      name: "HDFC Ergo",
      logo : "/services/hdfc-ergo.svg",
      content : [
        {
          name: "Repatriation",
          tableContent: [
            {
              headerName: "",
              context: "Included under medical expenses"
            }
          ]
        },
        {
          name: "Medical Evacuation",
          tableContent: [
            {
              headerName: "",
              context: "Included Under Medical Expenses"
            }
          ]
        },
        {
          name: "Dental Treatment",
          tableContent: [
            {
              headerName: "",
              context: "Up to $250 (Deductibles $100)"
            }
          ]
        },
        {
          name: "Pre-existing conditions cover",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Maternity Benefit",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500 (10 months waiting period)"
            }
          ]
        },
        {
          name: "Treatment for mental and nervous disorders",
          tableContent: [
            {
              headerName: "",
              context: "Up to $1,000"
            }
          ]
        },
        {
          name: "Accidental Death and Dismemberment / Personal Accident",
          tableContent: [
            {
              headerName: "",
              context: "Up to $20,000"
            }
          ]
        },
        {
          name: "Baggage Loss",
          tableContent: [
            {
              headerName: "",
              context: "Up to $1,000; Per baggage maximum 50% & Per article limit maximum 10%"
            }
          ]
        },
        {
          name: "Bail Bond",
          tableContent: [
            {
              headerName: "",
              context: "Up to $5,000"
            }
          ]
        },
        {
          name: "Sponsor Protection",
          tableContent: [
            {
              headerName: "",
              context: "Up to $10,000"
            }
          ]
        },
        {
          name: "Study Interruption",
          tableContent: [
            {
              headerName: "",
              context: "Up to $7,500"
            }
          ]
        }
      ]
    },
    {
      name: "Royal Sundaram",
      logo : "/services/royal-sundaram.svg",
      content: [
        {
          name: "Repatriation",
          tableContent: [
            {
              headerName: "",
              context: "Up to $2,500"
            }
          ]
        },
        {
          name: "Medical Evacuation",
          tableContent: [
            {
              headerName: "",
              context: "Included under Medical Expenses ($50,000)"
            }
          ]
        },
        {
          name: "Dental Treatment",
          tableContent: [
            {
              headerName: "",
              context: "Up to $250 (Deductible - $100)"
            }
          ]
        },
        {
          name: "Pre-existing conditions cover",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500"
            }
          ]
        },
        {
          name: "Maternity Benefit",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Treatment for mental and nervous disorders",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Accidental Death and Dismemberment / Personal Accident",
          tableContent: [
            {
              headerName: "",
              context: "Up to $10,000"
            }
          ]
        },
        {
          name: "Baggage Loss",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500"
            }
          ]
        },
        {
          name: "Bail Bond",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500"
            }
          ]
        },
        {
          name: "Sponsor Protection",
          tableContent: [
            {headerName: "",
              context: "Up to $10,000"
            }
          ]
        },
        {
          name: "Study Interruption",
          tableContent: [
            {headerName: "",
              context: "Up to $7,500"
            }
          ]
        }
      ]
    },
    {
      name: "Star Health",
      logo : "/services/star-health.svg",
      content : [
        {
      name : "Repatriation",
      tableContent : [
        {
          headerName: "",
          context: "Included under medical expenses"
        }
      ]
    },
    {
      name : "Medical Evacuation",
      tableContent : [
        {
          headerName: "",
          context: "Included under medical expenses"
        }
      ]
    },
    {
      name : "Dental Treatment",
      tableContent : [
        {
          headerName: "",
          context : "Not Available"
        }
      ]
    },
    {
      name: "Pre-existing conditions cover",
      tableContent : [
        {
          headerName: "",
          context: "Not Available"
        }
      ]
    },
    {
      name: "Maternity Benefit",
      tableContent: [
        {
          headerName: "",
          context: "Not Available"
        }
      ]
    },
    {
      name: "Treatment for mental and nervous disorders",
      tableContent: [
        {
          headerName: "",
          context: "Not Available"
        }
      ]
    },
    {
      name: "Accidental Death and Dismemberment / Personal Accident",
      tableContent: [
        {
          headerName: "",
          context: "Up to $5,000"
        }
      ]
    },
    {
      name: "Baggage Loss",
      tableContent: [
        {
          headerName: "",
          context: "Up to $300"
        }
      ]
    },
    {
      name: "Bail Bond",
      tableContent: [
        {
          headerName: "",
          context: "Up to $2,000"
        }
      ]
    },
    {
      name: "Sponsor Protection",
      tableContent: [
        {
          headerName: "",
          context: "Up to $5,000"
        }
      ]
    },
    {
      name: "Study Interruption",
      tableContent: [
        {
          headerName: "",
          context: "Up to $5,000"
        }
      ]
    }
  ]
  },{
    name : "Tata AIG",
    logo : "/services/tata-aig.svg",
    content : [
      {
        name: "Repatriation",
        tableContent: [
          {
            headerName: "",
            context: "Up to $2,500 (benefit included under Policy Maximum)"
          }
        ]
      },
      {
        name: "Medical Evacuation",
        tableContent: [
          {
            headerName: "",
            context: "Up to $5,000 (benefit included under Policy Maximum)"
          }
        ]
      },
      {
        name: "Dental Treatment",
        tableContent: [
          {
            headerName: "",
            context: "Up to $250 (Deductible - $100)"
          }
        ]
      },
      {
        name: "Pre-existing conditions cover",
        tableContent: [
          {
            headerName: "",
            context: "$500 (benefit included under Policy Maximum)"
          }
        ]
      },
      {
        name: "Maternity Benefit",
        tableContent: [
          {
            headerName: "",
            context: "Up to $500 (waiting period - 10 months)"
          }
        ]
      },
      {
        name: "Treatment for mental and nervous disorders",
        tableContent: [
          {
            headerName: "",
            context: "Not Available"
          }
        ]
      },
      {
        name: "Accidental Death and Dismemberment / Personal Accident",
        tableContent: [
          {
            headerName: "",
            context: "Up to $10,000"
          }
        ]
      },
      {
        name: "Baggage Loss",
        tableContent: [
          {
            headerName: "",
            context: "Up to $500"
          }
        ]
      },
      {
        name: "Bail Bond",
        tableContent: [
          {
            headerName: "",
            context: "Up to $500"
          }
        ]
      },
      {
        name: "Sponsor Protection",
        tableContent: [
          {
            headerName: "",
            context: "Up to $10,000"
          }
        ]
      },
      {
        name: "Study Interruption",
        tableContent: [
          {
            headerName: "",
            context: "Up to $7,500"
          }
        ]
      }
    ]
  }]

  },
  {
  countryName : "New Zealand",
    about : "Health insurance is mandatory for students who are planning to study in New Zealand, as per the New Zealand Government’s Education Code of Practice 2021. All universities require a comprehensive medical insurance from the international students for the duration of their study in New Zealand. At EpiCred, we understand that studying abroad is not an easy journey. Having the right insurance can help you provide the safety and protection without thinking about finances. Our insurance team helps students find the most affordable and customised plans that suit the needs of individual student. We compare different options from reliable and trusted companies, so that every student can get the best deal without searching multiple options themselves and can focus on their studies. ",
    insuranceProvider : "Southern Cross Travel Insurance (SCTI), Student Safe, Orbit Protect (Prime Plan), and Uni-Care ",
    companies : [
      {
        name: "SCTI",
        logo : "/services/scti.svg",
        content: [
          {
            name: "Medical Expenses Coverage",
            tableContent: [
              { headerName: "", context: "Unlimited" }
            ]
          },
          {
            name: "Medical Evacuation",
            tableContent: [
              { headerName: "", context: "Unlimited" }
            ]
          },
          {
            name: "Terrorism Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$100,000" }
            ]
          },
          {
            name: "Optical Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$300" }
            ]
          },
          {
            name: "Ancillary Services (e.g., Acupuncture)",
            tableContent: [
              { headerName: "", context: "Up to NZ$500" }
            ]
          },
          {
            name: "Mental Health Treatment",
            tableContent: [
              { headerName: "", context: "Up to NZ$30,000" }
            ]
          },
          {
            name: "Sexual Health Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$250" }
            ]
          },
          {
            name: "Emergency Dental Treatment",
            tableContent: [
              { headerName: "", context: "Up to NZ$500" }
            ]
          },
          {
            name: "Hospital Cash Allowance",
            tableContent: [
              { headerName: "", context: "NZ$100 per 24-hour period (up to NZ$5,000)" }
            ]
          },
          {
            name: "Extra Travel & Accommodation Costs",
            tableContent: [
              { headerName: "", context: "Up to NZ$5,000" }
            ]
          },
          {
            name: "Accompanying Person Coverage",
            tableContent: [
              { headerName: "", context: "Unlimited" }
            ]
          },
          {
            name: "Funeral Expenses",
            tableContent: [
              { headerName: "", context: "Up to NZ$50,000" }
            ]
          },
          {
            name: "Search and Rescue",
            tableContent: [
              { headerName: "", context: "Up to NZ$10,000" }
            ]
          },
          {
            name: "Baggage and Personal Items",
            tableContent: [
              { headerName: "", context: "Up to NZ$25,000" }
            ]
          },
          {
            name: "Jewelry and Watches",
            tableContent: [
              { headerName: "", context: "Up to NZ$1,500 per item, NZ$5,000 total" }
            ]
          },
          {
            name: "Laptops, Computers, Cameras",
            tableContent: [
              { headerName: "", context: "Up to NZ$2,500 per item, NZ$5,000 total" }
            ]
          },
          {
            name: "Baggage Delay",
            tableContent: [
              { headerName: "", context: "Up to NZ$500" }
            ]
          },
          {
            name: "Cash, Bank Cards, Travel Documents",
            tableContent: [
              { headerName: "", context: "Up to NZ$1,000 (sub-limit of NZ$500 for cash)" }
            ]
          },
          {
            name: "Personal Accident Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$50,000" }
            ]
          },
          {
            name: "Personal Liability",
            tableContent: [
              { headerName: "", context: "Up to NZ$1,000,000" }
            ]
          },
          {
            name: "Rental Vehicle Excess",
            tableContent: [
              { headerName: "", context: "Up to NZ$5,000" }
            ]
          },
          {
            name: "Home Country Visits (Medical Coverage)",
            tableContent: [
              { headerName: "", context: "Up to NZ$200,000" }
            ]
          },
          {
            name: "Pre-Existing Conditions",
            tableContent: [
              { headerName: "", context: "Limited coverage" }
            ]
          },
          {
            name: "Travel Cancellation/Interruption",
            tableContent: [
              { headerName: "", context: "Up to NZ$50,000 (before departure)" }
            ]
          },
          {
            name: "Repatriation to Home Country",
            tableContent: [
              { headerName: "", context: "Covered" }
            ]
          },
          {
            name: "Travel Insurance Refund",
            tableContent: [
              { headerName: "", context: "Partial refunds available if canceled within 14 days" }
            ]
          },
          {
            name: "Hijack Cash Benefit",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Kidnap and Ransom",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Missed Transport Connection",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Legal Costs (False Arrest)",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          }
        ]
      },
      {
        name: "Student Safe",
        logo : "/services/student-safe.svg",
        content: [
          {
            name: "Medical Expenses Coverage",
            tableContent: [
              { headerName: "", context: "Unlimited" }
            ]
          },
          {
            name: "Medical Evacuation",
            tableContent: [
              { headerName: "", context: "Unlimited" }
            ]
          },
          {
            name: "Terrorism Coverage",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Optical Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$200 per year" }
            ]
          },
          {
            name: "Ancillary Services (e.g., Acupuncture)",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Mental Health Treatment",
            tableContent: [
              { headerName: "", context: "Up to NZ$20,000" }
            ]
          },
          {
            name: "Sexual Health Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$215" }
            ]
          },
          {
            name: "Emergency Dental Treatment",
            tableContent: [
              { headerName: "", context: "Up to NZ$500" }
            ]
          },
          {
            name: "Hospital Cash Allowance",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Extra Travel & Accommodation Costs",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Accompanying Person Coverage",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Funeral Expenses",
            tableContent: [
              { headerName: "", context: "Up to NZ$100,000" }
            ]
          },
          {
            name: "Search and Rescue",
            tableContent: [
              { headerName: "", context: "Up to NZ$10,000" }
            ]
          },
          {
            name: "Baggage and Personal Items",
            tableContent: [
              { headerName: "", context: "Up to NZ$25,000" }
            ]
          },
          {
            name: "Jewelry and Watches",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Laptops, Computers, Cameras",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Baggage Delay",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Cash, Bank Cards, Travel Documents",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Personal Accident Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$20,000" }
            ]
          },
          {
            name: "Personal Liability",
            tableContent: [
              { headerName: "", context: "Up to NZ$2.5 million" }
            ]
          },
          {
            name: "Rental Vehicle Excess",
            tableContent: [
              { headerName: "", context: "Up to NZ$5,000" }
            ]
          },
          {
            name: "Home Country Visits (Medical Coverage)",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Pre-Existing Conditions",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Travel Cancellation/Interruption",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Repatriation to Home Country",
            tableContent: [
              { headerName: "", context: "Covered" }
            ]
          },
          {
            name: "Travel Insurance Refund",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Hijack Cash Benefit",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Kidnap and Ransom",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Missed Transport Connection",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Legal Costs (False Arrest)",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          }
        ]
      },
      {
        name: "Orbit Protect (Prime Plan)",
        logo : "/services/orbit-protect.svg",
        content: [
          {
            name: "Medical Expenses Coverage",
            tableContent: [
              { headerName: "", context: "Unlimited" }
            ]
          },
          {
            name: "Medical Evacuation",
            tableContent: [
              { headerName: "", context: "Unlimited" }
            ]
          },
          {
            name: "Terrorism Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$100,000" }
            ]
          },
          {
            name: "Optical Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$300" }
            ]
          },
          {
            name: "Ancillary Services (e.g., Acupuncture)",
            tableContent: [
              { headerName: "", context: "Up to NZ$500" }
            ]
          },
          {
            name: "Mental Health Treatment",
            tableContent: [
              { headerName: "", context: "Up to NZ$25,000" }
            ]
          },
          {
            name: "Sexual Health Coverage",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Emergency Dental Treatment",
            tableContent: [
              { headerName: "", context: "Up to NZ$1,000" }
            ]
          },
          {
            name: "Hospital Cash Allowance",
            tableContent: [
              { headerName: "", context: "NZ$100 per 24-hour period (up to NZ$1,000)" }
            ]
          },
          {
            name: "Extra Travel & Accommodation Costs",
            tableContent: [
              { headerName: "", context: "Up to NZ$5,000" }
            ]
          },
          {
            name: "Accompanying Person Coverage",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Funeral Expenses",
            tableContent: [
              { headerName: "", context: "Up to NZ$20,000" }
            ]
          },
          {
            name: "Search and Rescue",
            tableContent: [
              { headerName: "", context: "Up to NZ$10,000" }
            ]
          },
          {
            name: "Baggage and Personal Items",
            tableContent: [
              { headerName: "", context: "Up to NZ$25,000" }
            ]
          },
          {
            name: "Jewelry and Watches",
            tableContent: [
              { headerName: "", context: "Up to NZ$2,500 per item, NZ$5,000 total" }
            ]
          },
          {
            name: "Laptops, Computers, Cameras",
            tableContent: [
              { headerName: "", context: "Up to NZ$2,500 per item, NZ$5,000 total" }
            ]
          },
          {
            name: "Baggage Delay",
            tableContent: [
              { headerName: "", context: "Up to NZ$500" }
            ]
          },
          {
            name: "Cash, Bank Cards, Travel Documents",
            tableContent: [
              { headerName: "", context: "Up to NZ$2,000" }
            ]
          },
          {
            name: "Personal Accident Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$50,000" }
            ]
          },
          {
            name: "Personal Liability",
            tableContent: [
              { headerName: "", context: "Up to NZ$2 million" }
            ]
          },
          {
            name: "Rental Vehicle Excess",
            tableContent: [
              { headerName: "", context: "Up to NZ$5,000" }
            ]
          },
          {
            name: "Home Country Visits (Medical Coverage)",
            tableContent: [
              { headerName: "", context: "Up to NZ$100,000" }
            ]
          },
          {
            name: "Pre-Existing Conditions",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Travel Cancellation/Interruption",
            tableContent: [
              { headerName: "", context: "Up to NZ$25,000" }
            ]
          },
          {
            name: "Repatriation to Home Country",
            tableContent: [
              { headerName: "", context: "Covered" }
            ]
          },
          {
            name: "Travel Insurance Refund",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Hijack Cash Benefit",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Kidnap and Ransom",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Missed Transport Connection",
            tableContent: [
              { headerName: "", context: "Up to NZ$1,000" }
            ]
          },
          {
            name: "Legal Costs (False Arrest)",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          }
        ]
      },
      {
        name: "Uni-Care NZ Student Plan",
        logo : "/services/uni-care.svg",
        content: [
          {
            name: "Medical Expenses Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$1 million" }
            ]
          },
          {
            name: "Medical Evacuation",
            tableContent: [
              { headerName: "", context: "Up to NZ$500,000" }
            ]
          },
          {
            name: "Terrorism Coverage",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Optical Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$200" }
            ]
          },
          {
            name: "Ancillary Services (e.g., Acupuncture)",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Mental Health Treatment",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Sexual Health Coverage",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Emergency Dental Treatment",
            tableContent: [
              { headerName: "", context: "Up to NZ$500" }
            ]
          },
          {
            name: "Hospital Cash Allowance",
            tableContent: [
              { headerName: "", context: "Up to NZ$100 per day" }
            ]
          },
          {
            name: "Extra Travel & Accommodation Costs",
            tableContent: [
              { headerName: "", context: "Up to NZ$2,000" }
            ]
          },
          {
            name: "Accompanying Person Coverage",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Funeral Expenses",
            tableContent: [
              { headerName: "", context: "Up to NZ$15,000" }
            ]
          },
          {
            name: "Search and Rescue",
            tableContent: [
              { headerName: "", context: "Up to NZ$5,000" }
            ]
          },
          {
            name: "Baggage and Personal Items",
            tableContent: [
              { headerName: "", context: "Up to NZ$3,000" }
            ]
          },
          {
            name: "Jewelry and Watches",
            tableContent: [
              { headerName: "", context: "Up to NZ$1,500" }
            ]
          },
          {
            name: "Laptops, Computers, Cameras",
            tableContent: [
              { headerName: "", context: "Up to NZ$1,500" }
            ]
          },
          {
            name: "Baggage Delay",
            tableContent: [
              { headerName: "", context: "Up to NZ$500" }
            ]
          },
          {
            name: "Cash, Bank Cards, Travel Documents",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Personal Accident Coverage",
            tableContent: [
              { headerName: "", context: "Up to NZ$25,000" }
            ]
          },
          {
            name: "Personal Liability",
            tableContent: [
              { headerName: "", context: "Up to NZ$1 million" }
            ]
          },
          {
            name: "Rental Vehicle Excess",
            tableContent: [
              { headerName: "", context: "Up to NZ$2,500" }
            ]
          },
          {
            name: "Home Country Visits (Medical Coverage)",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Pre-Existing Conditions",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Travel Cancellation/Interruption",
            tableContent: [
              { headerName: "", context: "Up to NZ$15,000" }
            ]
          },
          {
            name: "Repatriation to Home Country",
            tableContent: [
              { headerName: "", context: "Covered" }
            ]
          },
          {
            name: "Travel Insurance Refund",
            tableContent: [
              { headerName: "", context: "Not specified" }
            ]
          },
          {
            name: "Hijack Cash Benefit",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Kidnap and Ransom",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Missed Transport Connection",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          },
          {
            name: "Legal Costs (False Arrest)",
            tableContent: [
              { headerName: "", context: "Not covered" }
            ]
          }
        ]
      }
    ]
      
  },
  {
    countryName : "Others",
    about : "Countries like Ireland, France and Spain also require mandatory health insurance for international students. Plans are customized according to each country's healthcare system, ensuring that students are protected during their course of study in abroad. At EpiCred, we understand that studying abroad is not an easy journey. Having the right insurance can help you provide the safety and protection without thinking about finances. Our insurance team helps students find the most affordable and customised plans that suit the needs of individual student. We compare different options from reliable and trusted companies, so that every student can get the best deal without searching multiple options themselves and can focus on their studies. ",
    insuranceProvider : " Tata AIG , Bajaj Alliance ,Niva Bupa ,HDFC Ergo ,Royal Sundaram ,Star Health  ",
    companies : [{
      name: "Bajaj Allianz",
      logo : "/services/bajaj-allianz.svg",
      content: [
        {
          name: "Repatriation",
          tableContent: [
            {
              headerName: "",
              context: "Included under Medical Expenses"
            }
          ]
        },
        {
          name: "Medical Evacuation",
          tableContent: [
            {
              headerName: "",
              context: "Included under Medical Expenses"
            }
          ]
        },
        {
          name: "Dental Treatment",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500 included in medical expenses (Deductible - $100)"
            }
          ]
        },
        {
          name: "Pre-existing conditions cover",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Maternity Benefit",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Treatment for mental and nervous disorders",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Accidental Death and Dismemberment / Personal Accident",
          tableContent: [
            {
              headerName: "",
              context: "Up to $25,000 (only 50% of the sum assured if insured is below 18 years)"
            }
          ]
        },
        {
          name: "Baggage Loss",
          tableContent: [
            {
              headerName: "",
              context: "Up to $1,000 Per baggage maximum 50% and per item in the baggage maximum 10% (Deductible - $100)"
            }
          ]
        },
        {
          name: "Bail Bond",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500 (Deductible - $50)"
            }
          ]
        },
        {
          name: "Sponsor Protection",
          tableContent: [
            {
              headerName: "",
              context: "Up to $10,000"
            }
          ]
        },
        {
          name: "Study Interruption",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        }
      ]
    },{
      name: "HDFC Ergo",
      logo : "/services/hdfc-ergo.svg",
      content : [
        {
          name: "Repatriation",
          tableContent: [
            {
              headerName: "",
              context: "Included under medical expenses"
            }
          ]
        },
        {
          name: "Medical Evacuation",
          tableContent: [
            {
              headerName: "",
              context: "Included Under Medical Expenses"
            }
          ]
        },
        {
          name: "Dental Treatment",
          tableContent: [
            {
              headerName: "",
              context: "Up to $250 (Deductibles $100)"
            }
          ]
        },
        {
          name: "Pre-existing conditions cover",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Maternity Benefit",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500 (10 months waiting period)"
            }
          ]
        },
        {
          name: "Treatment for mental and nervous disorders",
          tableContent: [
            {
              headerName: "",
              context: "Up to $1,000"
            }
          ]
        },
        {
          name: "Accidental Death and Dismemberment / Personal Accident",
          tableContent: [
            {
              headerName: "",
              context: "Up to $20,000"
            }
          ]
        },
        {
          name: "Baggage Loss",
          tableContent: [
            {
              headerName: "",
              context: "Up to $1,000; Per baggage maximum 50% & Per article limit maximum 10%"
            }
          ]
        },
        {
          name: "Bail Bond",
          tableContent: [
            {
              headerName: "",
              context: "Up to $5,000"
            }
          ]
        },
        {
          name: "Sponsor Protection",
          tableContent: [
            {
              headerName: "",
              context: "Up to $10,000"
            }
          ]
        },
        {
          name: "Study Interruption",
          tableContent: [
            {
              headerName: "",
              context: "Up to $7,500"
            }
          ]
        }
      ]
    },{
      name: "Royal Sundaram",
      logo : "/services/royal-sundaram.svg",
      content: [
        {
          name: "Repatriation",
          tableContent: [
            {
              headerName: "",
              context: "Up to $2,500"
            }
          ]
        },
        {
          name: "Medical Evacuation",
          tableContent: [
            {
              headerName: "",
              context: "Included under Medical Expenses ($50,000)"
            }
          ]
        },
        {
          name: "Dental Treatment",
          tableContent: [
            {
              headerName: "",
              context: "Up to $250 (Deductible - $100)"
            }
          ]
        },
        {
          name: "Pre-existing conditions cover",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500"
            }
          ]
        },
        {
          name: "Maternity Benefit",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Treatment for mental and nervous disorders",
          tableContent: [
            {
              headerName: "",
              context: "Not Available"
            }
          ]
        },
        {
          name: "Accidental Death and Dismemberment / Personal Accident",
          tableContent: [
            {
              headerName: "",
              context: "Up to $10,000"
            }
          ]
        },
        {
          name: "Baggage Loss",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500"
            }
          ]
        },
        {
          name: "Bail Bond",
          tableContent: [
            {
              headerName: "",
              context: "Up to $500"
            }
          ]
        },
        {
          name: "Sponsor Protection",
          tableContent: [
            {headerName: "",
              context: "Up to $10,000"
            }
          ]
        },
        {
          name: "Study Interruption",
          tableContent: [
            {headerName: "",
              context: "Up to $7,500"
            }
          ]
        }
      ]
    },{
      name: "Star Health",
      logo : "/services/star-health.svg",
      content : [
        {
      name : "Repatriation",
      tableContent : [
        {
          headerName: "",
          context: "Included under medical expenses"
        }
      ]
    },
    {
      name : "Medical Evacuation",
      tableContent : [
        {
          headerName: "",
          context: "Included under medical expenses"
        }
      ]
    },
    {
      name : "Dental Treatment",
      tableContent : [
        {
          headerName: "",
          context : "Not Available"
        }
      ]
    },
    {
      name: "Pre-existing conditions cover",
      tableContent : [
        {
          headerName: "",
          context: "Not Available"
        }
      ]
    },
    {
      name: "Maternity Benefit",
      tableContent: [
        {
          headerName: "",
          context: "Not Available"
        }
      ]
    },
    {
      name: "Treatment for mental and nervous disorders",
      tableContent: [
        {
          headerName: "",
          context: "Not Available"
        }
      ]
    },
    {
      name: "Accidental Death and Dismemberment / Personal Accident",
      tableContent: [
        {
          headerName: "",
          context: "Up to $5,000"
        }
      ]
    },
    {
      name: "Baggage Loss",
      tableContent: [
        {
          headerName: "",
          context: "Up to $300"
        }
      ]
    },
    {
      name: "Bail Bond",
      tableContent: [
        {
          headerName: "",
          context: "Up to $2,000"
        }
      ]
    },
    {
      name: "Sponsor Protection",
      tableContent: [
        {
          headerName: "",
          context: "Up to $5,000"
        }
      ]
    },
    {
      name: "Study Interruption",
      tableContent: [
        {
          headerName: "",
          context: "Up to $5,000"
        }
      ]
    }
  ]
  },{
    name : "Tata AIG",
    logo : "/services/tata-aig.svg",
    content : [
      {
        name: "Repatriation",
        tableContent: [
          {
            headerName: "",
            context: "Up to $2,500 (benefit included under Policy Maximum)"
          }
        ]
      },
      {
        name: "Medical Evacuation",
        tableContent: [
          {
            headerName: "",
            context: "Up to $5,000 (benefit included under Policy Maximum)"
          }
        ]
      },
      {
        name: "Dental Treatment",
        tableContent: [
          {
            headerName: "",
            context: "Up to $250 (Deductible - $100)"
          }
        ]
      },
      {
        name: "Pre-existing conditions cover",
        tableContent: [
          {
            headerName: "",
            context: "$500 (benefit included under Policy Maximum)"
          }
        ]
      },
      {
        name: "Maternity Benefit",
        tableContent: [
          {
            headerName: "",
            context: "Up to $500 (waiting period - 10 months)"
          }
        ]
      },
      {
        name: "Treatment for mental and nervous disorders",
        tableContent: [
          {
            headerName: "",
            context: "Not Available"
          }
        ]
      },
      {
        name: "Accidental Death and Dismemberment / Personal Accident",
        tableContent: [
          {
            headerName: "",
            context: "Up to $10,000"
          }
        ]
      },
      {
        name: "Baggage Loss",
        tableContent: [
          {
            headerName: "",
            context: "Up to $500"
          }
        ]
      },
      {
        name: "Bail Bond",
        tableContent: [
          {
            headerName: "",
            context: "Up to $500"
          }
        ]
      },
      {
        name: "Sponsor Protection",
        tableContent: [
          {
            headerName: "",
            context: "Up to $10,000"
          }
        ]
      },
      {
        name: "Study Interruption",
        tableContent: [
          {
            headerName: "",
            context: "Up to $7,500"
          }
        ]
      }
    ]
  }]

  }
 ];
 export default insuranceData;
