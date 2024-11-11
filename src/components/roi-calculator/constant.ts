interface SalaryData {
    entry_level_salary: string; // Salary range in the format "min - max"
}

interface EducationLevel {
    [ranking: string]: SalaryData;
}

interface Branch {
    [educationLevel: string]: EducationLevel;
}

interface Country {
    [branch: string]: Branch;
}

interface AverageSalary {
    [country: string]: Country;
}

export const averageSalary: AverageSalary = {
    "India": {
        "Computer Science Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Aerospace Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Biotechnology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Chemical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Civil Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Electrical and Electronics Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Engineering Management": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Finance": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Industrial Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Information Technology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Materials Science and Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Mechanical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Others": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
    },
    "England": {
        "Computer Science Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Aerospace Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Biotechnology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Chemical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Civil Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Electrical and Electronics Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Engineering Management": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Finance": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Industrial Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Information Technology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Materials Science and Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Mechanical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Others": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
    },
    "Canada": {
        "Computer Science Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Aerospace Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Biotechnology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Chemical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Civil Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Electrical and Electronics Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Engineering Management": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Finance": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Industrial Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Information Technology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Materials Science and Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Mechanical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Others": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
    },
    "Australia": {
        "Computer Science Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Aerospace Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Biotechnology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Chemical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Civil Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Electrical and Electronics Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Engineering Management": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Finance": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Industrial Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Information Technology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Materials Science and Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Mechanical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Others": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
    },
    "USA": {
        "Computer Science Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Aerospace Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Biotechnology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Chemical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Civil Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Electrical and Electronics Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Engineering Management": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Finance": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Industrial Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Information Technology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Materials Science and Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Mechanical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Others": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
    },
    "Germany": {
        "Computer Science Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Aerospace Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Biotechnology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Chemical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Civil Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Electrical and Electronics Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Engineering Management": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Finance": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Industrial Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Information Technology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Materials Science and Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Mechanical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Others": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
    },
    "UAE": {
        "Computer Science Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Aerospace Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Biotechnology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Chemical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Civil Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Electrical and Electronics Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Engineering Management": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Finance": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Industrial Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Information Technology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Materials Science and Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Mechanical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Others": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
    },
    "Others": {
        "Computer Science Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Aerospace Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Biotechnology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Chemical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Civil Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Electrical and Electronics Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Engineering Management": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Finance": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Industrial Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Information Technology": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Materials Science and Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Mechanical Engineering": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
        "Others": {
            "PhD": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "Master's": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹800,000 - ₹1,200,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹600,000 - ₹800,000"
                },
                "Others": {
                    "entry_level_salary": "₹500,000 - ₹700,000"
                }
            },
            "Graduate": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹600,000 - ₹900,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹500,000 - ₹800,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹400,000 - ₹600,000"
                },
                "Others": {
                    "entry_level_salary": "₹300,000 - ₹500,000"
                }
            },
            "12th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            },
            "10th Grade": {
                "Top 10": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 50": {
                    "entry_level_salary": "₹1,200,000 - ₹1,800,000"
                },
                "Top 100": {
                    "entry_level_salary": "₹1,000,000 - ₹1,500,000"
                },
                "Top 200": {
                    "entry_level_salary": "₹900,000 - ₹1,200,000"
                },
                "Others": {
                    "entry_level_salary": "₹700,000 - ₹1,000,000"
                }
            }
        },
    },
}

export const partTimeEarning: Record<string, { range: string }> = {
    "India": {
        "range": "₹10,000 - ₹30,000"
    },
    "England": {
        "range": "₹50,000 - ₹80,000"
    },
    "Canada": {
        "range": "₹45,000 - ₹70,000"
    },
    "Australia": {
        "range": "₹50,000 - ₹90,000"
    },
    "USA": {
        "range": "₹60,000 - ₹1,00,000"
    },
    "Germany": {
        "range": "₹40,000 - ₹70,000"
    },
    "UAE": {
        "range": "₹30,000 - ₹60,000"
    },
    "Others": {
        "range": "₹20,000 - ₹50,000"
    }
}


export const courses = [
    "Computer Science Engineering",
    "Aerospace Engineering",
    "Biotechnology",
    "Chemical Engineering",
    "Civil Engineering",
    "Electrical and Electronics Engineering",
    "Engineering Management",
    "Finance",
    "Industrial Engineering",
    "Information Technology",
    "Material Science",
    "Mechanical Engineering",
    "MIS",
    "Others"
]


