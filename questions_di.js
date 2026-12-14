window.DI_SETS = [
  {
    context: {
      chartType: "Line Graph",
      title: "Daily Mock Tests Attempted (Mon-Fri)",
      description: "Mon: 18, Tue: 22, Wed: 20, Thu: 26, Fri: 24",
      headers: ["Day", "Mon", "Tue", "Wed", "Thu", "Fri"],
      rows: [["Mocks", "18", "22", "20", "26", "24"]]
    },
    questions: [
      { q: "Average mocks attempted per day (Mon-Fri):", options: ["21.0", "22.0", "22.5", "23.0"], ans: 1, shortcut: "110 / 5 = 22.", traditional: "(18+22+20+26+24)/5 = 22." },
      { q: "Thu mocks are what % more than Mon mocks?", options: ["40.0%", "44.4%", "45.0%", "50.0%"], ans: 1, shortcut: "8 / 18 = 44.4%.", traditional: "((26-18)/18)*100 = 44.4%." },
      { q: "Ratio of Wed mocks to Fri mocks:", options: ["5 : 6", "6 : 5", "4 : 5", "3 : 4"], ans: 0, shortcut: "20 : 24 = 5 : 6.", traditional: "Divide by 4 -> 5:6." },
      { q: "Tue mocks are what % of Thu mocks?", options: ["80.0%", "84.6%", "85.0%", "88.0%"], ans: 1, shortcut: "22 / 26 = 84.6%.", traditional: "(22/26)*100 = 84.6%." },
      { q: "Difference between Thu and Mon mocks:", options: ["6", "8", "10", "12"], ans: 1, shortcut: "26 - 18 = 8.", traditional: "26 - 18 = 8." }
    ]
  },
  {
    context: {
      chartType: "Single Bar Graph",
      title: "Sectional Qualified Count Across 4 Centers",
      description: "C1: 140, C2: 180, C3: 160, C4: 220",
      headers: ["Center", "C1", "C2", "C3", "C4"],
      rows: [["Qualified", "140", "180", "160", "220"]]
    },
    questions: [
      { q: "Total qualified across all 4 centers:", options: ["680", "700", "720", "740"], ans: 1, shortcut: "140+180+160+220 = 700.", traditional: "Sum = 700." },
      { q: "C4 count exceeds C1 count by what %?", options: ["50.0%", "55.0%", "57.1%", "60.0%"], ans: 2, shortcut: "80 / 140 = 57.1%.", traditional: "((220-140)/140)*100 = 57.1%." },
      { q: "Ratio of C2 to C3:", options: ["8 : 9", "9 : 8", "7 : 8", "6 : 7"], ans: 1, shortcut: "180 : 160 = 9 : 8.", traditional: "Divide by 20 -> 9:8." },
      { q: "Average qualified count per center:", options: ["165", "170", "175", "180"], ans: 2, shortcut: "700 / 4 = 175.", traditional: "700 / 4 = 175." },
      { q: "C1 + C3 combined count:", options: ["280", "290", "300", "310"], ans: 2, shortcut: "140 + 160 = 300.", traditional: "Add 140 and 160 = 300." }
    ]
  },
  {
    context: {
      chartType: "Table Data",
      title: "RRB Clerk Applicants by Zone",
      description: "Male vs Female across 3 zones.",
      headers: ["Zone", "Male", "Female"],
      rows: [
        ["North", "600", "400"],
        ["South", "700", "500"],
        ["East", "500", "300"]
      ]
    },
    questions: [
      { q: "Total Female applicants:", options: ["1100", "1200", "1300", "1400"], ans: 1, shortcut: "400+500+300 = 1200.", traditional: "Sum = 1200." },
      { q: "Total Male applicants:", options: ["1700", "1800", "1900", "2000"], ans: 1, shortcut: "600+700+500 = 1800.", traditional: "Sum = 1800." },
      { q: "Ratio of total Male to total Female:", options: ["2 : 3", "3 : 2", "4 : 3", "5 : 3"], ans: 1, shortcut: "1800 : 1200 = 3 : 2.", traditional: "Divide by 600 -> 3:2." },
      { q: "South zone total applicants:", options: ["1100", "1150", "1200", "1250"], ans: 2, shortcut: "700 + 500 = 1200.", traditional: "Add 700 and 500 = 1200." },
      { q: "North Female is what % of North Male?", options: ["60.0%", "66.6%", "70.0%", "75.0%"], ans: 1, shortcut: "400 / 600 = 66.6%.", traditional: "(400/600)*100 = 66.6%." }
    ]
  },
  {
    context: {
      chartType: "Pie Chart",
      title: "Allocation of 300 Quant Questions",
      description: "Speed: 20%, Series: 20%, Arithmetic: 40%, DI: 20%.",
      headers: ["Topic", "Share", "Count"],
      rows: [
        ["Speed", "20%", "60"],
        ["Series", "20%", "60"],
        ["Arithmetic", "40%", "120"],
        ["DI", "20%", "60"]
      ]
    },
    questions: [
      { q: "Central angle for Arithmetic (40%):", options: ["120 deg", "132 deg", "144 deg", "150 deg"], ans: 2, shortcut: "0.40 * 360 = 144 deg.", traditional: "(40/100)*360 = 144 deg." },
      { q: "Arithmetic exceeds DI by:", options: ["40", "50", "60", "70"], ans: 2, shortcut: "120 - 60 = 60.", traditional: "(40%-20%) of 300 = 60." },
      { q: "Ratio of Speed to Arithmetic:", options: ["1 : 2", "2 : 3", "1 : 3", "2 : 5"], ans: 0, shortcut: "60 : 120 = 1 : 2.", traditional: "60/120 = 1/2." },
      { q: "Series + DI combined:", options: ["100", "110", "120", "130"], ans: 2, shortcut: "60 + 60 = 120.", traditional: "Sum = 120." },
      { q: "If DI increases by 25%, new DI:", options: ["70", "72", "75", "80"], ans: 2, shortcut: "60 * 1.25 = 75.", traditional: "60 + 15 = 75." }
    ]
  },
  {
    context: {
      chartType: "Double Bar Graph",
      title: "Shift A vs Shift B Correct Questions (out of 40)",
      description: "Compare Shift A and Shift B across 3 days.",
      headers: ["Day", "Shift A", "Shift B"],
      rows: [
        ["Day 1", "28", "32"],
        ["Day 2", "30", "26"],
        ["Day 3", "34", "32"]
      ]
    },
    questions: [
      { q: "Total correct in Shift A:", options: ["90", "92", "94", "96"], ans: 1, shortcut: "28+30+34 = 92.", traditional: "Sum = 92." },
      { q: "Total correct in Shift B:", options: ["88", "90", "92", "94"], ans: 1, shortcut: "32+26+32 = 90.", traditional: "Sum = 90." },
      { q: "On Day 1, Shift B is what % more than Shift A?", options: ["12.5%", "14.3%", "15.0%", "16.6%"], ans: 1, shortcut: "4 / 28 = 14.3%.", traditional: "((32-28)/28)*100 = 14.3%." },
      { q: "Ratio of Day 2 Shift A to Day 3 Shift A:", options: ["15 : 17", "14 : 17", "13 : 17", "12 : 17"], ans: 0, shortcut: "30 : 34 = 15 : 17.", traditional: "Divide by 2 -> 15:17." },
      { q: "Average of Shift B across 3 days:", options: ["28", "29", "30", "31"], ans: 2, shortcut: "90 / 3 = 30.", traditional: "90 / 3 = 30." }
    ]
  },
  {
    context: {
      chartType: "Line Graph",
      title: "Speed Math Accuracy % (Mon-Fri)",
      description: "Mon: 70%, Tue: 75%, Wed: 80%, Thu: 85%, Fri: 90%",
      headers: ["Day", "Mon", "Tue", "Wed", "Thu", "Fri"],
      rows: [["Accuracy", "70%", "75%", "80%", "85%", "90%"]]
    },
    questions: [
      { q: "Average accuracy across 5 days:", options: ["78%", "80%", "82%", "85%"], ans: 1, shortcut: "Middle value = 80%.", traditional: "(70+75+80+85+90)/5 = 80%." },
      { q: "Percentage rise from Mon to Fri:", options: ["25.0%", "28.6%", "30.0%", "33.3%"], ans: 1, shortcut: "20 / 70 = 28.6%.", traditional: "((90-70)/70)*100 = 28.6%." },
      { q: "Ratio of Tue to Thu accuracy:", options: ["15 : 17", "14 : 17", "13 : 17", "3 : 4"], ans: 0, shortcut: "75 : 85 = 15 : 17.", traditional: "Divide by 5 -> 15:17." },
      { q: "Fri accuracy exceeds Wed by:", options: ["8%", "10%", "12%", "15%"], ans: 1, shortcut: "90% - 80% = 10%.", traditional: "90 - 80 = 10." },
      { q: "If 50 questions attempted on Thu, correct count:", options: ["40", "41", "42", "42.5"], ans: 3, shortcut: "85% of 50 = 42.5.", traditional: "0.85 * 50 = 42.5." }
    ]
  },
  {
    context: {
      chartType: "Table Data",
      title: "Savings Accounts Opened (in hundreds)",
      description: "Urban vs Rural across 3 months.",
      headers: ["Month", "Urban", "Rural"],
      rows: [
        ["Jan", "30", "50"],
        ["Feb", "40", "60"],
        ["Mar", "50", "70"]
      ]
    },
    questions: [
      { q: "Total Rural accounts:", options: ["160", "170", "180", "190"], ans: 2, shortcut: "50+60+70 = 180.", traditional: "Sum = 180." },
      { q: "Total Urban accounts:", options: ["110", "120", "130", "140"], ans: 1, shortcut: "30+40+50 = 120.", traditional: "Sum = 120." },
      { q: "Ratio of total Rural to total Urban:", options: ["3 : 2", "2 : 3", "4 : 3", "5 : 3"], ans: 0, shortcut: "180 : 120 = 3 : 2.", traditional: "Divide by 60 -> 3:2." },
      { q: "Mar total exceeds Jan total by:", options: ["30", "35", "40", "45"], ans: 2, shortcut: "120 - 80 = 40.", traditional: "(50+70) - (30+50) = 40." },
      { q: "Feb Urban is what % of Feb Rural?", options: ["60.0%", "66.6%", "70.0%", "75.0%"], ans: 1, shortcut: "40 / 60 = 66.6%.", traditional: "(40/60)*100 = 66.6%." }
    ]
  },
  {
    context: {
      chartType: "Double Bar Graph",
      title: "Practice Sets Completed by X vs Y",
      description: "Student X vs Student Y across 3 weeks.",
      headers: ["Week", "Student X", "Student Y"],
      rows: [
        ["W1", "12", "15"],
        ["W2", "18", "15"],
        ["W3", "20", "25"]
      ]
    },
    questions: [
      { q: "Total sets by Student X:", options: ["45", "48", "50", "52"], ans: 2, shortcut: "12+18+20 = 50.", traditional: "Sum = 50." },
      { q: "Total sets by Student Y:", options: ["50", "52", "55", "60"], ans: 2, shortcut: "15+15+25 = 55.", traditional: "Sum = 55." },
      { q: "In W3, Student Y is what % more than X?", options: ["20%", "25%", "30%", "35%"], ans: 1, shortcut: "5 / 20 = 25%.", traditional: "((25-20)/20)*100 = 25%." },
      { q: "Ratio of W1 X to W3 Y:", options: ["12 : 25", "11 : 25", "3 : 5", "4 : 7"], ans: 0, shortcut: "12 : 25.", traditional: "GCD is 1 -> 12:25." },
      { q: "Average weekly sets of Student X:", options: ["15.5", "16.0", "16.7", "17.0"], ans: 2, shortcut: "50 / 3 = 16.7.", traditional: "50 / 3 = 16.66..." }
    ]
  },
  {
    context: {
      chartType: "Pie Chart",
      title: "240 Minutes Daily Prep Split",
      description: "Quant: 35%, Reasoning: 35%, GA: 20%, Computer: 10%.",
      headers: ["Subject", "Share", "Mins"],
      rows: [
        ["Quant", "35%", "84m"],
        ["Reasoning", "35%", "84m"],
        ["GA", "20%", "48m"],
        ["Computer", "10%", "24m"]
      ]
    },
    questions: [
      { q: "Quant + GA combined time:", options: ["124m", "128m", "132m", "136m"], ans: 2, shortcut: "84 + 48 = 132m.", traditional: "55% of 240 = 132m." },
      { q: "Ratio of GA to Computer time:", options: ["2 : 1", "3 : 1", "3 : 2", "4 : 1"], ans: 0, shortcut: "48 : 24 = 2 : 1.", traditional: "48/24 = 2/1." },
      { q: "Central angle for Computer (10%):", options: ["24 deg", "30 deg", "36 deg", "45 deg"], ans: 2, shortcut: "0.10 * 360 = 36 deg.", traditional: "(10/100)*360 = 36 deg." },
      { q: "Reasoning exceeds GA time by:", options: ["30m", "32m", "36m", "40m"], ans: 2, shortcut: "84 - 48 = 36m.", traditional: "15% of 240 = 36m." },
      { q: "Computer time is what % of Quant time?", options: ["25.0%", "28.6%", "30.0%", "33.3%"], ans: 1, shortcut: "24 / 84 = 28.6%.", traditional: "(24/84)*100 = 28.6%." }
    ]
  },
  {
    context: {
      chartType: "Single Bar Graph",
      title: "Prelims Scores Across 5 Mocks (out of 80)",
      description: "P1: 52, P2: 56, P3: 60, P4: 64, P5: 68",
      headers: ["Mock", "P1", "P2", "P3", "P4", "P5"],
      rows: [["Score", "52", "56", "60", "64", "68"]]
    },
    questions: [
      { q: "Average score across 5 Prelims mocks:", options: ["58", "60", "62", "64"], ans: 1, shortcut: "Middle term = 60.", traditional: "(52+56+60+64+68)/5 = 60." },
      { q: "Percentage rise from P1 to P5:", options: ["28.5%", "30.8%", "32.0%", "35.0%"], ans: 1, shortcut: "16 / 52 = 30.8%.", traditional: "((68-52)/52)*100 = 30.8%." },
      { q: "Ratio of P2 to P4 score:", options: ["7 : 8", "8 : 7", "6 : 7", "5 : 6"], ans: 0, shortcut: "56 : 64 = 7 : 8.", traditional: "Divide by 8 -> 7:8." },
      { q: "Difference between P5 and P3 scores:", options: ["6", "8", "10", "12"], ans: 1, shortcut: "68 - 60 = 8.", traditional: "68 - 60 = 8." },
      { q: "Total score in P1 and P5 together:", options: ["116", "118", "120", "124"], ans: 2, shortcut: "52 + 68 = 120.", traditional: "Add 52 and 68 = 120." }
    ]
  }
];
