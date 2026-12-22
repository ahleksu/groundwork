// Invented buyers. Copy of docs/sample-data.json. No person, employer, ID number, or payment reference here is real.
export default {
  "about": "Invented buyers for Groundwork. No person, employer, ID number, or payment reference here is real. daysBeforeLoad counts back from the day that a person selects Load sample data. The expected results were computed for a load on 2026-12-22. The failed rules and the open warnings stay the same for a load up to 2027-12-21. The ages in the arithmetic rise by one after each birthday.",
  "expectedForLoadDate": "2026-12-22",
  "buyers": [
    {
      "request": {
        "summary": "Housing loan application: Maria Santos",
        "description": "I am a line supervisor. I want to apply for the 27 sq m house and lot. My payslip and ID are attached.",
        "city": "Calamba, Laguna",
        "contact": "maria@example.com"
      },
      "buyer": {
        "fullName": "Maria Santos",
        "birthDate": "1994-08-21",
        "buyerType": "local",
        "householdStaff": false,
        "declaredMonthlyIncome": 30000,
        "savingsMonths": 24,
        "lumpSumPaid": false,
        "location": "outside"
      },
      "unit": {
        "unitType": "houseAndLot",
        "floorArea": 27,
        "price": 950000,
        "loanAmount": 950000,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00388"
      },
      "documents": {
        "governmentId": {
          "name": "Maria Santos",
          "birthDate": "1994-08-21",
          "idType": "nationalId",
          "idNumber": "1234-5678-9012-3456"
        },
        "secondId": null,
        "proofOfIncome": {
          "kind": "payslip",
          "employer": "Lakeview Garments Manufacturing Inc.",
          "grossMonthlyIncome": 30000,
          "daysBeforeLoad": 30
        },
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": true,
      "expected": {
        "failedRules": [],
        "openWarnings": [],
        "listResult": "Pre-qualified",
        "arithmetic": {
          "R1": "32 ≤ 65",
          "R2": "30 ≤ 30, 32 + 30 ≤ 70",
          "R3": "24 ≥ 12 months",
          "R4": "950,000 ≤ 950,000",
          "R5": "30,000 < 34,685.82",
          "R6": "4,005.24 ÷ 30,000 = 13.4% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Jose Ramirez",
        "description": "I own an auto supply shop. I earn about 52,000 a month in a good month. Tax return and permit attached.",
        "city": "Quezon City",
        "contact": "jose@example.com"
      },
      "buyer": {
        "fullName": "Jose Ramirez",
        "birthDate": "1985-06-02",
        "buyerType": "selfEmployed",
        "householdStaff": false,
        "declaredMonthlyIncome": 52000,
        "savingsMonths": 36,
        "lumpSumPaid": false,
        "location": "NCR"
      },
      "unit": {
        "unitType": "condoLow",
        "floorArea": 27,
        "price": 1500000,
        "loanAmount": 1500000,
        "termYears": 25
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00402"
      },
      "documents": {
        "governmentId": {
          "name": "Jose Ramirez",
          "birthDate": "1985-06-02",
          "idType": "driversLicense",
          "idNumber": "N01-23-456789"
        },
        "secondId": null,
        "proofOfIncome": null,
        "itr1701": {
          "annualIncome": 456000,
          "taxYear": 2025
        },
        "businessPermit": {
          "businessName": "Ramirez Auto Supply",
          "daysBeforeLoad": 200
        },
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [
          "R5"
        ],
        "openWarnings": [
          "W3"
        ],
        "listResult": "Not ready: 1 rule, 1 warning",
        "arithmetic": {
          "R1": "41 ≤ 65",
          "R2": "25 ≤ 30, 41 + 25 ≤ 70",
          "R3": "36 ≥ 12 months",
          "R4": "1,500,000 ≤ 1,500,000",
          "R5": "52,000 < 47,855.82",
          "R6": "7,113.17 ÷ 52,000 = 13.7% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Liza Navarro",
        "description": "I work as a household worker in Riyadh. The house is for my mother and my two children. My employer signed my certificate.",
        "city": "Riyadh, for a house in Lipa, Batangas",
        "contact": "liza@example.com"
      },
      "buyer": {
        "fullName": "Liza Navarro",
        "birthDate": "1992-03-14",
        "buyerType": "overseas",
        "householdStaff": true,
        "declaredMonthlyIncome": 28000,
        "savingsMonths": 18,
        "lumpSumPaid": false,
        "location": "outside"
      },
      "unit": {
        "unitType": "houseAndLot",
        "floorArea": 27,
        "price": 950000,
        "loanAmount": 950000,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00417"
      },
      "documents": {
        "governmentId": {
          "name": "Liza Navarro",
          "birthDate": "1992-03-17",
          "idType": "passport",
          "idNumber": "P1234567A"
        },
        "secondId": null,
        "proofOfIncome": null,
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": {
          "kind": "certificate",
          "employer": "Al Noor household",
          "grossMonthlyIncome": 28000,
          "daysBeforeLoad": 60,
          "employerIdCopyAttached": false
        }
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [],
        "openWarnings": [
          "W2",
          "W5"
        ],
        "listResult": "Not ready: 2 warnings",
        "arithmetic": {
          "R1": "34 ≤ 65",
          "R2": "30 ≤ 30, 34 + 30 ≤ 70",
          "R3": "18 ≥ 12 months",
          "R4": "950,000 ≤ 950,000",
          "R5": "overseas worker, exempt",
          "R6": "4,005.24 ÷ 28,000 = 14.3% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Ramon Dela Cruz",
        "description": "I am a warehouse manager and I retire in a few years. I will pay most of the price in cash and borrow 300,000.",
        "city": "Caloocan City",
        "contact": "ramon@example.com"
      },
      "buyer": {
        "fullName": "Ramon Dela Cruz",
        "birthDate": "1960-05-10",
        "buyerType": "local",
        "householdStaff": false,
        "declaredMonthlyIncome": 40000,
        "savingsMonths": 240,
        "lumpSumPaid": false,
        "location": "NCR"
      },
      "unit": {
        "unitType": "houseAndLot",
        "floorArea": 25,
        "price": 844440,
        "loanAmount": 300000,
        "termYears": 3
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00421"
      },
      "documents": {
        "governmentId": {
          "name": "Ramon Dela Cruz",
          "birthDate": "1960-05-10",
          "idType": "nationalId",
          "idNumber": "2345-6789-0123-4567"
        },
        "secondId": null,
        "proofOfIncome": {
          "kind": "certificate",
          "employer": "Eastgate Logistics Corp.",
          "grossMonthlyIncome": 40000,
          "daysBeforeLoad": 20
        },
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [
          "R1"
        ],
        "openWarnings": [],
        "listResult": "Not ready: 1 rule",
        "arithmetic": {
          "R1": "66 ≤ 65",
          "R2": "3 ≤ 30, 66 + 3 ≤ 70",
          "R3": "240 ≥ 12 months",
          "R4": "844,440 ≤ 844,440",
          "R5": "40,000 < 47,855.82",
          "R6": "8,724.36 ÷ 40,000 = 21.8% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Angelica Bautista",
        "description": "I am an accounting clerk. I want the longest term so that the monthly payment is low.",
        "city": "San Fernando, Pampanga",
        "contact": "angelica@example.com"
      },
      "buyer": {
        "fullName": "Angelica Bautista",
        "birthDate": "1981-02-14",
        "buyerType": "local",
        "householdStaff": false,
        "declaredMonthlyIncome": 32000,
        "savingsMonths": 60,
        "lumpSumPaid": false,
        "location": "outside"
      },
      "unit": {
        "unitType": "houseAndLot",
        "floorArea": 30,
        "price": 950000,
        "loanAmount": 950000,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00433"
      },
      "documents": {
        "governmentId": {
          "name": "Angelica Bautista",
          "birthDate": "1981-02-14",
          "idType": "driversLicense",
          "idNumber": "D02-34-567890"
        },
        "secondId": null,
        "proofOfIncome": {
          "kind": "itr2316",
          "employer": "Southfield Medical Supplies Inc.",
          "grossMonthlyIncome": 32000,
          "daysBeforeLoad": 300
        },
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [
          "R2"
        ],
        "openWarnings": [],
        "listResult": "Not ready: 1 rule",
        "arithmetic": {
          "R1": "45 ≤ 65",
          "R2": "30 ≤ 30, 45 + 30 ≤ 70",
          "R3": "60 ≥ 12 months",
          "R4": "950,000 ≤ 950,000",
          "R5": "32,000 < 34,685.82",
          "R6": "4,005.24 ÷ 32,000 = 12.5% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Rogelio Mendoza",
        "description": "My wife and I run a small store. I became a Pag-IBIG member this year and I have 8 months of savings.",
        "city": "Tanauan, Batangas",
        "contact": "rogelio@example.com"
      },
      "buyer": {
        "fullName": "Rogelio Mendoza",
        "birthDate": "1988-11-03",
        "buyerType": "selfEmployed",
        "householdStaff": false,
        "declaredMonthlyIncome": 18000,
        "savingsMonths": 8,
        "lumpSumPaid": false,
        "location": "outside"
      },
      "unit": {
        "unitType": "houseAndLot",
        "floorArea": 24,
        "price": 844440,
        "loanAmount": 844440,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00447"
      },
      "documents": {
        "governmentId": {
          "name": "Rogelio Mendoza",
          "birthDate": "1988-11-03",
          "idType": "nationalId",
          "idNumber": "3456-7890-1234-5678"
        },
        "secondId": null,
        "proofOfIncome": null,
        "itr1701": {
          "annualIncome": 216000,
          "taxYear": 2025
        },
        "businessPermit": {
          "businessName": "Mendoza Sari-Sari Store",
          "daysBeforeLoad": 150
        },
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [
          "R3"
        ],
        "openWarnings": [],
        "listResult": "Not ready: 1 rule",
        "arithmetic": {
          "R1": "38 ≤ 65",
          "R2": "30 ≤ 30, 38 + 30 ≤ 70",
          "R3": "8 ≥ 12 months",
          "R4": "844,440 ≤ 844,440",
          "R5": "18,000 < 34,685.82",
          "R6": "3,560.19 ÷ 18,000 = 19.8% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Cristina Villanueva",
        "description": "I am a quality inspector. The agent quoted 900,000 for the 25 sq m unit with a fence upgrade.",
        "city": "Santa Rosa, Laguna",
        "contact": "cristina@example.com"
      },
      "buyer": {
        "fullName": "Cristina Villanueva",
        "birthDate": "1990-07-19",
        "buyerType": "local",
        "householdStaff": false,
        "declaredMonthlyIncome": 29000,
        "savingsMonths": 30,
        "lumpSumPaid": false,
        "location": "outside"
      },
      "unit": {
        "unitType": "houseAndLot",
        "floorArea": 25,
        "price": 900000,
        "loanAmount": 900000,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00452"
      },
      "documents": {
        "governmentId": {
          "name": "Cristina Villanueva",
          "birthDate": "1990-07-19",
          "idType": "passport",
          "idNumber": "P2345678B"
        },
        "secondId": null,
        "proofOfIncome": {
          "kind": "payslip",
          "employer": "Riverbend Food Processing Corp.",
          "grossMonthlyIncome": 29000,
          "daysBeforeLoad": 45
        },
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [
          "R4"
        ],
        "openWarnings": [],
        "listResult": "Not ready: 1 rule",
        "arithmetic": {
          "R1": "36 ≤ 65",
          "R2": "30 ≤ 30, 36 + 30 ≤ 70",
          "R3": "30 ≥ 12 months",
          "R4": "900,000 ≤ 844,440",
          "R5": "29,000 < 34,685.82",
          "R6": "3,794.44 ÷ 29,000 = 13.1% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Noel Aquino",
        "description": "I am a security guard on minimum wage. This is my first home loan.",
        "city": "Lucena, Quezon",
        "contact": "noel@example.com"
      },
      "buyer": {
        "fullName": "Noel Aquino",
        "birthDate": "1996-01-27",
        "buyerType": "local",
        "householdStaff": false,
        "declaredMonthlyIncome": 11000,
        "savingsMonths": 14,
        "lumpSumPaid": false,
        "location": "outside"
      },
      "unit": {
        "unitType": "houseAndLot",
        "floorArea": 27,
        "price": 950000,
        "loanAmount": 950000,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00468"
      },
      "documents": {
        "governmentId": {
          "name": "Noel Aquino",
          "birthDate": "1996-01-27",
          "idType": "nationalId",
          "idNumber": "5678-9012-3456-7890"
        },
        "secondId": null,
        "proofOfIncome": {
          "kind": "payslip",
          "employer": "Coastal Security Services Inc.",
          "grossMonthlyIncome": 11000,
          "daysBeforeLoad": 25
        },
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [
          "R6"
        ],
        "openWarnings": [],
        "listResult": "Not ready: 1 rule",
        "arithmetic": {
          "R1": "30 ≤ 65",
          "R2": "30 ≤ 30, 30 + 30 ≤ 70",
          "R3": "14 ≥ 12 months",
          "R4": "950,000 ≤ 950,000",
          "R5": "11,000 < 34,685.82",
          "R6": "4,005.24 ÷ 11,000 = 36.4% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Jennifer Garcia",
        "description": "I am a team leader in a contact center. I married last year and my passport has my married name.",
        "city": "Pasig City",
        "contact": "jennifer@example.com"
      },
      "buyer": {
        "fullName": "Jennifer Garcia",
        "birthDate": "1991-09-09",
        "buyerType": "local",
        "householdStaff": false,
        "declaredMonthlyIncome": 38000,
        "savingsMonths": 48,
        "lumpSumPaid": false,
        "location": "NCR"
      },
      "unit": {
        "unitType": "condoLow",
        "floorArea": 24,
        "price": 1280000,
        "loanAmount": 1280000,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00473"
      },
      "documents": {
        "governmentId": {
          "name": "Jennifer Garcia-Reyes",
          "birthDate": "1991-09-09",
          "idType": "passport",
          "idNumber": "P3456789C"
        },
        "secondId": null,
        "proofOfIncome": {
          "kind": "payslip",
          "employer": "Northpoint Contact Center Inc.",
          "grossMonthlyIncome": 38000,
          "daysBeforeLoad": 120
        },
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [],
        "openWarnings": [
          "W1",
          "W4"
        ],
        "listResult": "Not ready: 2 warnings",
        "arithmetic": {
          "R1": "35 ≤ 65",
          "R2": "30 ≤ 30, 35 + 30 ≤ 70",
          "R3": "48 ≥ 12 months",
          "R4": "1,280,000 ≤ 1,280,000",
          "R5": "38,000 < 47,855.82",
          "R6": "5,396.53 ÷ 38,000 = 14.2% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Paolo Reyes",
        "description": "I am a seafarer. I sent a photo of my contract from the ship. I can send a clearer copy when I reach port.",
        "city": "At sea, for a unit in Cebu City",
        "contact": "paolo@example.com"
      },
      "buyer": {
        "fullName": "Paolo Reyes",
        "birthDate": "1989-04-30",
        "buyerType": "overseas",
        "householdStaff": false,
        "declaredMonthlyIncome": 65000,
        "savingsMonths": 40,
        "lumpSumPaid": false,
        "location": "outside"
      },
      "unit": {
        "unitType": "condoHigh",
        "floorArea": 28,
        "price": 1800000,
        "loanAmount": 1800000,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00489"
      },
      "documents": {
        "governmentId": {
          "name": "Paolo Reyes",
          "birthDate": "1989-04-30",
          "idType": "driversLicense",
          "idNumber": "N0298765432"
        },
        "secondId": null,
        "proofOfIncome": null,
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": {
          "kind": "contract",
          "employer": "",
          "grossMonthlyIncome": 65000,
          "daysBeforeLoad": null,
          "employerIdCopyAttached": false
        }
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [
          "R7"
        ],
        "openWarnings": [
          "W6"
        ],
        "listResult": "Not ready: 1 rule, 1 warning",
        "arithmetic": {
          "R1": "37 ≤ 65",
          "R2": "30 ≤ 30, 37 + 30 ≤ 70",
          "R3": "40 ≥ 12 months",
          "R4": "1,800,000 ≤ 1,800,000",
          "R5": "overseas worker, exempt",
          "R6": "7,588.87 ÷ 65,000 = 11.7% ≤ 35%",
          "R7": "missing values: overseasProof"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Eduardo Pascual",
        "description": "I am a delivery driver. My reservation receipt and my ID are attached.",
        "city": "Malolos, Bulacan",
        "contact": "eduardo@example.com"
      },
      "buyer": {
        "fullName": "Eduardo Pascual",
        "birthDate": "1987-12-12",
        "buyerType": "local",
        "householdStaff": false,
        "declaredMonthlyIncome": 27000,
        "savingsMonths": 20,
        "lumpSumPaid": false,
        "location": "outside"
      },
      "unit": {
        "unitType": "houseAndLot",
        "floorArea": 27,
        "price": 950000,
        "loanAmount": 950000,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00495"
      },
      "documents": {
        "governmentId": {
          "name": "Eduardo Pascual",
          "birthDate": "1987-12-12",
          "idType": "nationalId",
          "idNumber": "4567-8901-2345-6789"
        },
        "secondId": null,
        "proofOfIncome": {
          "kind": "certificate",
          "employer": "Tri-Valley Hardware Trading",
          "grossMonthlyIncome": 27000,
          "daysBeforeLoad": 15
        },
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [],
        "openWarnings": [
          "W7",
          "W8"
        ],
        "listResult": "Not ready: 2 warnings",
        "arithmetic": {
          "R1": "39 ≤ 65",
          "R2": "30 ≤ 30, 39 + 30 ≤ 70",
          "R3": "20 ≥ 12 months",
          "R4": "950,000 ≤ 950,000",
          "R5": "27,000 < 34,685.82",
          "R6": "4,005.24 ÷ 27,000 = 14.8% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Danilo Ocampo",
        "description": "I am a store helper. My agent filled in the form for me.",
        "city": "Malolos, Bulacan",
        "contact": "danilo@example.com"
      },
      "buyer": {
        "fullName": "Danilo Ocampo",
        "birthDate": "1993-03-03",
        "buyerType": "local",
        "householdStaff": false,
        "declaredMonthlyIncome": 26000,
        "savingsMonths": 13,
        "lumpSumPaid": false,
        "location": "outside"
      },
      "unit": {
        "unitType": "houseAndLot",
        "floorArea": 26,
        "price": 844440,
        "loanAmount": 844440,
        "termYears": 30
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00495"
      },
      "documents": {
        "governmentId": {
          "name": "Danilo Ocampo",
          "birthDate": "1993-03-03",
          "idType": "nationalId",
          "idNumber": "4567-8901-2345-6789"
        },
        "secondId": null,
        "proofOfIncome": {
          "kind": "payslip",
          "employer": "Tri-Valley Hardware Trading",
          "grossMonthlyIncome": 26000,
          "daysBeforeLoad": 40
        },
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": null
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [],
        "openWarnings": [
          "W7",
          "W8"
        ],
        "listResult": "Not ready: 2 warnings",
        "arithmetic": {
          "R1": "33 ≤ 65",
          "R2": "30 ≤ 30, 33 + 30 ≤ 70",
          "R3": "13 ≥ 12 months",
          "R4": "844,440 ≤ 844,440",
          "R5": "26,000 < 34,685.82",
          "R6": "3,560.19 ÷ 26,000 = 13.7% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    },
    {
      "request": {
        "summary": "Housing loan application: Rosalinda Tolentino",
        "description": "I am a staff nurse in Dubai. I come home in 2028 and I want the unit ready by then.",
        "city": "Dubai, for a unit in Marikina City",
        "contact": "rosalinda@example.com"
      },
      "buyer": {
        "fullName": "Rosalinda Tolentino",
        "birthDate": "1986-10-05",
        "buyerType": "overseas",
        "householdStaff": false,
        "declaredMonthlyIncome": 90000,
        "savingsMonths": 72,
        "lumpSumPaid": false,
        "location": "NCR"
      },
      "unit": {
        "unitType": "condoHigh",
        "floorArea": 30,
        "price": 1800000,
        "loanAmount": 1800000,
        "termYears": 25
      },
      "reservation": {
        "paymentReferenceId": "RES-2026-00501"
      },
      "documents": {
        "governmentId": {
          "name": "Rosalinda Tolentino",
          "birthDate": "1986-10-05",
          "idType": "passport",
          "idNumber": "P4567890D"
        },
        "secondId": null,
        "proofOfIncome": null,
        "itr1701": null,
        "businessPermit": null,
        "overseasProof": {
          "kind": "contract",
          "employer": "Gulf Coast Specialist Clinic",
          "grossMonthlyIncome": 90000,
          "daysBeforeLoad": 200,
          "employerIdCopyAttached": false
        }
      },
      "markPreQualifiedOnLoad": false,
      "expected": {
        "failedRules": [],
        "openWarnings": [],
        "listResult": "Ready to mark",
        "arithmetic": {
          "R1": "40 ≤ 65",
          "R2": "25 ≤ 30, 40 + 25 ≤ 70",
          "R3": "72 ≥ 12 months",
          "R4": "1,800,000 ≤ 1,800,000",
          "R5": "overseas worker, exempt",
          "R6": "8,535.80 ÷ 90,000 = 9.5% ≤ 35%",
          "R7": "every required document has its values"
        }
      }
    }
  ]
};
