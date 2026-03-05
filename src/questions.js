// ─── PRIMARY SCHOOL QUESTIONS ────────────────────────────────────────────────
// schoolType: "primary"  |  level: "ECD A" | "ECD B" | "Grade 1" ... "Grade 7"

// ─── HIGH SCHOOL O LEVEL ─────────────────────────────────────────────────────
// schoolType: "high"  |  level: "O Level"  |  subject: varies

// ─── HIGH SCHOOL A LEVEL ─────────────────────────────────────────────────────
// schoolType: "high"  |  level: "A Level"  |  subject: varies

const questions = [

  // ══════════════════════════════════════════════════════
  //  PRIMARY — ECD A
  // ══════════════════════════════════════════════════════
  { id: 1,  schoolType:"primary", level:"ECD A", subject:"Mathematics", question:"How many fingers do you have on one hand?", options:["3","4","5","6"], answer:"5" },
  { id: 2,  schoolType:"primary", level:"ECD A", subject:"Mathematics", question:"Which shape has 3 sides?", options:["Circle","Square","Triangle","Rectangle"], answer:"Triangle" },
  { id: 3,  schoolType:"primary", level:"ECD A", subject:"Mathematics", question:"What comes after number 4?", options:["3","5","6","2"], answer:"5" },
  { id: 4,  schoolType:"primary", level:"ECD A", subject:"Mathematics", question:"How many eyes do you have?", options:["1","2","3","4"], answer:"2" },
  { id: 5,  schoolType:"primary", level:"ECD A", subject:"English",     question:"Which of these is a colour?", options:["Cat","Run","Blue","Big"], answer:"Blue" },
  { id: 6,  schoolType:"primary", level:"ECD A", subject:"English",     question:"What sound does a dog make?", options:["Moo","Woof","Quack","Meow"], answer:"Woof" },
  { id: 7,  schoolType:"primary", level:"ECD A", subject:"English",     question:"Which letter starts the word APPLE?", options:["B","P","A","E"], answer:"A" },
  { id: 8,  schoolType:"primary", level:"ECD A", subject:"English",     question:"How many letters are in the word CAT?", options:["2","3","4","5"], answer:"3" },

  // ══════════════════════════════════════════════════════
  //  PRIMARY — ECD B
  // ══════════════════════════════════════════════════════
  { id: 9,  schoolType:"primary", level:"ECD B", subject:"Mathematics", question:"What is 1 + 1?", options:["1","2","3","4"], answer:"2" },
  { id: 10, schoolType:"primary", level:"ECD B", subject:"Mathematics", question:"Which number is bigger: 5 or 3?", options:["3","5","Both","Neither"], answer:"5" },
  { id: 11, schoolType:"primary", level:"ECD B", subject:"Mathematics", question:"How many wheels does a bicycle have?", options:["1","2","3","4"], answer:"2" },
  { id: 12, schoolType:"primary", level:"ECD B", subject:"Mathematics", question:"Count: ★★★★ — how many stars?", options:["3","4","5","6"], answer:"4" },
  { id: 13, schoolType:"primary", level:"ECD B", subject:"English",     question:"Which word is a fruit?", options:["Chair","Mango","Run","Happy"], answer:"Mango" },
  { id: 14, schoolType:"primary", level:"ECD B", subject:"English",     question:"What is the opposite of HOT?", options:["Warm","Cold","Big","Tall"], answer:"Cold" },
  { id: 15, schoolType:"primary", level:"ECD B", subject:"English",     question:"Which word rhymes with CAT?", options:["Dog","Hat","Cow","Pig"], answer:"Hat" },
  { id: 16, schoolType:"primary", level:"ECD B", subject:"English",     question:"Which letter comes after A?", options:["C","Z","B","D"], answer:"B" },

  // ══════════════════════════════════════════════════════
  //  PRIMARY — GRADE 1
  // ══════════════════════════════════════════════════════
  { id: 17, schoolType:"primary", level:"Grade 1", subject:"Mathematics", question:"What is 2 + 3?", options:["4","5","6","7"], answer:"5" },
  { id: 18, schoolType:"primary", level:"Grade 1", subject:"Mathematics", question:"How many sides does a triangle have?", options:["2","3","4","5"], answer:"3" },
  { id: 19, schoolType:"primary", level:"Grade 1", subject:"Mathematics", question:"What is 10 – 4?", options:["5","6","7","8"], answer:"6" },
  { id: 20, schoolType:"primary", level:"Grade 1", subject:"Mathematics", question:"Which number comes after 9?", options:["8","10","11","7"], answer:"10" },
  { id: 21, schoolType:"primary", level:"Grade 1", subject:"Mathematics", question:"What is 3 × 2?", options:["5","6","7","8"], answer:"6" },
  { id: 22, schoolType:"primary", level:"Grade 1", subject:"English",     question:"Which letter comes after D?", options:["C","E","F","B"], answer:"E" },
  { id: 23, schoolType:"primary", level:"Grade 1", subject:"English",     question:"What is the opposite of big?", options:["tall","fat","small","wide"], answer:"small" },
  { id: 24, schoolType:"primary", level:"Grade 1", subject:"English",     question:"Which of these is a vowel?", options:["B","C","A","D"], answer:"A" },
  { id: 25, schoolType:"primary", level:"Grade 1", subject:"English",     question:"Which word names an animal?", options:["run","dog","blue","jump"], answer:"dog" },

  // ══════════════════════════════════════════════════════
  //  PRIMARY — GRADE 2
  // ══════════════════════════════════════════════════════
  { id: 26, schoolType:"primary", level:"Grade 2", subject:"Mathematics", question:"What is 15 + 7?", options:["20","21","22","23"], answer:"22" },
  { id: 27, schoolType:"primary", level:"Grade 2", subject:"Mathematics", question:"What is 24 ÷ 4?", options:["4","5","6","7"], answer:"6" },
  { id: 28, schoolType:"primary", level:"Grade 2", subject:"Mathematics", question:"What is 9 × 3?", options:["24","27","30","33"], answer:"27" },
  { id: 29, schoolType:"primary", level:"Grade 2", subject:"English",     question:"What is the plural of child?", options:["childs","childen","children","childes"], answer:"children" },
  { id: 30, schoolType:"primary", level:"Grade 2", subject:"English",     question:"Which word rhymes with cake?", options:["take","car","come","sit"], answer:"take" },
  { id: 31, schoolType:"primary", level:"Grade 2", subject:"English",     question:"Pick the adjective: 'The red ball rolled away.'", options:["ball","rolled","red","away"], answer:"red" },

  // ══════════════════════════════════════════════════════
  //  PRIMARY — GRADE 3
  // ══════════════════════════════════════════════════════
  { id: 32, schoolType:"primary", level:"Grade 3", subject:"Mathematics", question:"What is 123 + 456?", options:["567","579","589","599"], answer:"579" },
  { id: 33, schoolType:"primary", level:"Grade 3", subject:"Mathematics", question:"What is 7 × 8?", options:["54","56","58","60"], answer:"56" },
  { id: 34, schoolType:"primary", level:"Grade 3", subject:"Mathematics", question:"How many centimetres are in 1 metre?", options:["10","100","1000","10000"], answer:"100" },
  { id: 35, schoolType:"primary", level:"Grade 3", subject:"Science",     question:"Which planet is closest to the Sun?", options:["Venus","Earth","Mercury","Mars"], answer:"Mercury" },
  { id: 36, schoolType:"primary", level:"Grade 3", subject:"Science",     question:"What gas do plants release during photosynthesis?", options:["Carbon dioxide","Nitrogen","Oxygen","Hydrogen"], answer:"Oxygen" },
  { id: 37, schoolType:"primary", level:"Grade 3", subject:"Science",     question:"What is the boiling point of water?", options:["50°C","75°C","100°C","120°C"], answer:"100°C" },

  // ══════════════════════════════════════════════════════
  //  PRIMARY — GRADE 4
  // ══════════════════════════════════════════════════════
  { id: 38, schoolType:"primary", level:"Grade 4", subject:"Mathematics",    question:"What is 25% of 200?", options:["25","40","50","75"], answer:"50" },
  { id: 39, schoolType:"primary", level:"Grade 4", subject:"Mathematics",    question:"What is the area of a rectangle 6cm × 4cm?", options:["20cm²","22cm²","24cm²","26cm²"], answer:"24cm²" },
  { id: 40, schoolType:"primary", level:"Grade 4", subject:"Mathematics",    question:"Round 3748 to the nearest hundred.", options:["3700","3750","3800","4000"], answer:"3800" },
  { id: 41, schoolType:"primary", level:"Grade 4", subject:"Social Studies", question:"What is the capital city of Zimbabwe?", options:["Bulawayo","Mutare","Harare","Gweru"], answer:"Harare" },
  { id: 42, schoolType:"primary", level:"Grade 4", subject:"Social Studies", question:"How many provinces does Zimbabwe have?", options:["8","9","10","11"], answer:"10" },
  { id: 43, schoolType:"primary", level:"Grade 4", subject:"Social Studies", question:"Who was Zimbabwe's first president?", options:["Robert Mugabe","Canaan Banana","Emmerson Mnangagwa","Joshua Nkomo"], answer:"Canaan Banana" },

  // ══════════════════════════════════════════════════════
  //  PRIMARY — GRADE 5
  // ══════════════════════════════════════════════════════
  { id: 44, schoolType:"primary", level:"Grade 5", subject:"Mathematics", question:"What is the LCM of 4 and 6?", options:["8","10","12","24"], answer:"12" },
  { id: 45, schoolType:"primary", level:"Grade 5", subject:"Mathematics", question:"Convert 3/5 to a percentage.", options:["35%","50%","60%","65%"], answer:"60%" },
  { id: 46, schoolType:"primary", level:"Grade 5", subject:"Mathematics", question:"What is the perimeter of a square with side 9cm?", options:["27cm","36cm","45cm","81cm"], answer:"36cm" },
  { id: 47, schoolType:"primary", level:"Grade 5", subject:"Science",     question:"What is the chemical symbol for water?", options:["WA","H2O","HO2","W2O"], answer:"H2O" },
  { id: 48, schoolType:"primary", level:"Grade 5", subject:"Science",     question:"What force pulls objects towards Earth?", options:["Magnetism","Friction","Gravity","Tension"], answer:"Gravity" },
  { id: 49, schoolType:"primary", level:"Grade 5", subject:"Science",     question:"How many bones does an adult human have?", options:["186","196","206","216"], answer:"206" },

  // ══════════════════════════════════════════════════════
  //  PRIMARY — GRADE 6
  // ══════════════════════════════════════════════════════
  { id: 50, schoolType:"primary", level:"Grade 6", subject:"Mathematics", question:"What is the square root of 144?", options:["10","11","12","13"], answer:"12" },
  { id: 51, schoolType:"primary", level:"Grade 6", subject:"Mathematics", question:"What is 15% of 360?", options:["48","54","60","66"], answer:"54" },
  { id: 52, schoolType:"primary", level:"Grade 6", subject:"English",     question:"What figure of speech is: 'The wind whispered'?", options:["Simile","Metaphor","Personification","Hyperbole"], answer:"Personification" },
  { id: 53, schoolType:"primary", level:"Grade 6", subject:"English",     question:"What is a synonym for courageous?", options:["cowardly","brave","timid","lazy"], answer:"brave" },
  { id: 54, schoolType:"primary", level:"Grade 6", subject:"English",     question:"Which sentence uses the passive voice?", options:["The dog chased the cat.","The cat was chased by the dog.","She runs fast.","We played football."], answer:"The cat was chased by the dog." },

  // ══════════════════════════════════════════════════════
  //  PRIMARY — GRADE 7
  // ══════════════════════════════════════════════════════
  { id: 55, schoolType:"primary", level:"Grade 7", subject:"Mathematics",    question:"What is the probability of rolling a 4 on a fair die?", options:["1/4","1/6","1/3","1/2"], answer:"1/6" },
  { id: 56, schoolType:"primary", level:"Grade 7", subject:"Mathematics",    question:"Expand: 3(2x + 5)", options:["6x+5","6x+15","5x+15","6x+8"], answer:"6x+15" },
  { id: 57, schoolType:"primary", level:"Grade 7", subject:"Mathematics",    question:"What is the gradient of a line through (0,0) and (4,8)?", options:["1","1.5","2","2.5"], answer:"2" },
  { id: 58, schoolType:"primary", level:"Grade 7", subject:"Science",        question:"What is the powerhouse of the cell?", options:["Nucleus","Ribosome","Mitochondria","Vacuole"], answer:"Mitochondria" },
  { id: 59, schoolType:"primary", level:"Grade 7", subject:"Science",        question:"Which organ produces insulin?", options:["Liver","Kidney","Pancreas","Stomach"], answer:"Pancreas" },
  { id: 60, schoolType:"primary", level:"Grade 7", subject:"Social Studies", question:"In which year did Zimbabwe gain independence?", options:["1978","1979","1980","1981"], answer:"1980" },
  { id: 61, schoolType:"primary", level:"Grade 7", subject:"Social Studies", question:"What is the highest mountain in Zimbabwe?", options:["Mount Darwin","Nyangani","Bvumba","Chimanimani"], answer:"Nyangani" },

  // ══════════════════════════════════════════════════════
  //  HIGH SCHOOL — O LEVEL
  // ══════════════════════════════════════════════════════
  { id: 62, schoolType:"high", level:"O Level", subject:"Mathematics",  question:"Solve: 2x + 5 = 13. What is x?", options:["3","4","5","6"], answer:"4" },
  { id: 63, schoolType:"high", level:"O Level", subject:"Mathematics",  question:"What is the value of π (pi) to 2 decimal places?", options:["3.12","3.14","3.16","3.18"], answer:"3.14" },
  { id: 64, schoolType:"high", level:"O Level", subject:"Mathematics",  question:"Factorise: x² – 9", options:["(x–3)(x–3)","(x+3)(x+3)","(x–3)(x+3)","(x–9)(x+1)"], answer:"(x–3)(x+3)" },
  { id: 65, schoolType:"high", level:"O Level", subject:"Mathematics",  question:"What is the area of a circle with radius 7cm? (π = 22/7)", options:["144cm²","154cm²","164cm²","174cm²"], answer:"154cm²" },
  { id: 66, schoolType:"high", level:"O Level", subject:"Mathematics",  question:"If y = 3x² – 2x + 1, what is y when x = 2?", options:["7","9","11","13"], answer:"9" },
  { id: 67, schoolType:"high", level:"O Level", subject:"English",      question:"Which literary device is used in: 'Life is a journey'?", options:["Simile","Metaphor","Personification","Alliteration"], answer:"Metaphor" },
  { id: 68, schoolType:"high", level:"O Level", subject:"English",      question:"What is the plural of 'criterion'?", options:["criterions","criterias","criteria","criterium"], answer:"criteria" },
  { id: 69, schoolType:"high", level:"O Level", subject:"English",      question:"Identify the clause type: 'Although it was raining, we played.'", options:["Main clause","Subordinate clause","Relative clause","Noun clause"], answer:"Subordinate clause" },
  { id: 70, schoolType:"high", level:"O Level", subject:"English",      question:"What is a soliloquy?", options:["A conversation between two characters","A speech by one character alone","A song in a play","A poem with 14 lines"], answer:"A speech by one character alone" },
  { id: 71, schoolType:"high", level:"O Level", subject:"Science",      question:"What is Newton's Second Law of Motion?", options:["Every action has an equal reaction","F = ma","Objects remain at rest unless acted upon","Energy cannot be created or destroyed"], answer:"F = ma" },
  { id: 72, schoolType:"high", level:"O Level", subject:"Science",      question:"What is the atomic number of Carbon?", options:["4","6","8","12"], answer:"6" },
  { id: 73, schoolType:"high", level:"O Level", subject:"Science",      question:"Which organelle is responsible for photosynthesis?", options:["Mitochondria","Ribosome","Chloroplast","Nucleus"], answer:"Chloroplast" },
  { id: 74, schoolType:"high", level:"O Level", subject:"Science",      question:"What type of bond holds water molecules together?", options:["Ionic","Covalent","Hydrogen","Metallic"], answer:"Hydrogen" },
  { id: 75, schoolType:"high", level:"O Level", subject:"History",      question:"In which year did the First World War begin?", options:["1912","1914","1916","1918"], answer:"1914" },
  { id: 76, schoolType:"high", level:"O Level", subject:"History",      question:"Who was the first Prime Minister of Zimbabwe?", options:["Joshua Nkomo","Robert Mugabe","Abel Muzorewa","Ndabaningi Sithole"], answer:"Robert Mugabe" },
  { id: 77, schoolType:"high", level:"O Level", subject:"History",      question:"What was the name of Zimbabwe before independence?", options:["Zambia","Rhodesia","Nyasaland","Bechuanaland"], answer:"Rhodesia" },
  { id: 78, schoolType:"high", level:"O Level", subject:"Geography",    question:"What is the longest river in Africa?", options:["Congo","Niger","Zambezi","Nile"], answer:"Nile" },
  { id: 79, schoolType:"high", level:"O Level", subject:"Geography",    question:"Which type of rock is formed from cooled magma?", options:["Sedimentary","Metamorphic","Igneous","Limestone"], answer:"Igneous" },
  { id: 80, schoolType:"high", level:"O Level", subject:"Geography",    question:"What is the capital city of South Africa (seat of government)?", options:["Cape Town","Johannesburg","Pretoria","Durban"], answer:"Pretoria" },
  { id: 81, schoolType:"high", level:"O Level", subject:"Accounting",   question:"What is the accounting equation?", options:["Assets = Revenue + Expenses","Assets = Liabilities + Equity","Profit = Revenue – Assets","Equity = Assets + Liabilities"], answer:"Assets = Liabilities + Equity" },
  { id: 82, schoolType:"high", level:"O Level", subject:"Accounting",   question:"What does GAAP stand for?", options:["General Accounting and Audit Principles","Generally Accepted Accounting Principles","Government Accounting and Analysis Practices","General Asset Audit Procedures"], answer:"Generally Accepted Accounting Principles" },
  { id: 83, schoolType:"high", level:"O Level", subject:"Accounting",   question:"A debit entry in a cash account means:", options:["Cash decreased","Cash increased","Liability increased","Expense decreased"], answer:"Cash increased" },
  { id: 84, schoolType:"high", level:"O Level", subject:"Commerce",     question:"What is the purpose of a bill of lading?", options:["To record tax payments","To acknowledge receipt of goods for shipping","To confirm a bank loan","To list company shareholders"], answer:"To acknowledge receipt of goods for shipping" },
  { id: 85, schoolType:"high", level:"O Level", subject:"Commerce",     question:"What does GDP stand for?", options:["Gross Domestic Product","General Debt Policy","Government Development Plan","Gross Distribution Profit"], answer:"Gross Domestic Product" },

  // ══════════════════════════════════════════════════════
  //  HIGH SCHOOL — A LEVEL
  // ══════════════════════════════════════════════════════
  { id: 86, schoolType:"high", level:"A Level", subject:"Mathematics",  question:"Differentiate y = 3x³ – 2x² + 5x – 7", options:["9x² – 4x + 5","9x² – 4x – 7","6x² – 4x + 5","3x² – 2x + 5"], answer:"9x² – 4x + 5" },
  { id: 87, schoolType:"high", level:"A Level", subject:"Mathematics",  question:"Evaluate: ∫(2x + 3)dx", options:["x² + 3x + C","2x² + 3x + C","x² + 3 + C","2x + C"], answer:"x² + 3x + C" },
  { id: 88, schoolType:"high", level:"A Level", subject:"Mathematics",  question:"What is the determinant of the matrix [[2,3],[1,4]]?", options:["5","8","11","14"], answer:"5" },
  { id: 89, schoolType:"high", level:"A Level", subject:"Mathematics",  question:"Solve: log₂(8) = ?", options:["2","3","4","8"], answer:"3" },
  { id: 90, schoolType:"high", level:"A Level", subject:"Mathematics",  question:"What is the sum of an infinite geometric series with a=4, r=0.5?", options:["6","8","10","12"], answer:"8" },
  { id: 91, schoolType:"high", level:"A Level", subject:"Physics",      question:"What is the formula for kinetic energy?", options:["KE = mgh","KE = ½mv²","KE = mv","KE = Fd"], answer:"KE = ½mv²" },
  { id: 92, schoolType:"high", level:"A Level", subject:"Physics",      question:"What is the speed of light in a vacuum?", options:["3×10⁶ m/s","3×10⁷ m/s","3×10⁸ m/s","3×10⁹ m/s"], answer:"3×10⁸ m/s" },
  { id: 93, schoolType:"high", level:"A Level", subject:"Physics",      question:"What is the unit of electric resistance?", options:["Volt","Ampere","Watt","Ohm"], answer:"Ohm" },
  { id: 94, schoolType:"high", level:"A Level", subject:"Physics",      question:"Which law states PV = nRT?", options:["Boyle's Law","Charles' Law","Ideal Gas Law","Dalton's Law"], answer:"Ideal Gas Law" },
  { id: 95, schoolType:"high", level:"A Level", subject:"Chemistry",    question:"What is the electron configuration of Sodium (Na)?", options:["2,8,1","2,8,2","2,8,8","2,6,2"], answer:"2,8,1" },
  { id: 96, schoolType:"high", level:"A Level", subject:"Chemistry",    question:"What type of reaction is: CH₄ + 2O₂ → CO₂ + 2H₂O?", options:["Neutralisation","Combustion","Precipitation","Displacement"], answer:"Combustion" },
  { id: 97, schoolType:"high", level:"A Level", subject:"Chemistry",    question:"What is the pH of a neutral solution at 25°C?", options:["5","6","7","8"], answer:"7" },
  { id: 98, schoolType:"high", level:"A Level", subject:"Biology",      question:"What is the process by which mRNA is made from DNA?", options:["Translation","Transcription","Replication","Transduction"], answer:"Transcription" },
  { id: 99, schoolType:"high", level:"A Level", subject:"Biology",      question:"Which bond holds complementary base pairs in DNA?", options:["Ionic","Covalent","Hydrogen","Peptide"], answer:"Hydrogen" },
  { id:100, schoolType:"high", level:"A Level", subject:"Biology",      question:"What is the role of ATP in cellular respiration?", options:["It stores genetic information","It is the primary energy currency","It catalyses reactions","It transports oxygen"], answer:"It is the primary energy currency" },
  { id:101, schoolType:"high", level:"A Level", subject:"Economics",    question:"What does the Phillips Curve show?", options:["Relationship between GDP and trade","Inverse relationship between inflation and unemployment","Relationship between money supply and interest rates","Price level vs national output"], answer:"Inverse relationship between inflation and unemployment" },
  { id:102, schoolType:"high", level:"A Level", subject:"Economics",    question:"In perfect competition, in the long run firms earn:", options:["Supernormal profit","Normal profit","Zero revenue","Negative profit"], answer:"Normal profit" },
  { id:103, schoolType:"high", level:"A Level", subject:"Economics",    question:"What is a monopsony?", options:["One seller in a market","One buyer in a market","Two competing sellers","Government price control"], answer:"One buyer in a market" },
  { id:104, schoolType:"high", level:"A Level", subject:"History",      question:"What was the primary cause of the Cold War?", options:["Competition over African colonies","Ideological conflict between capitalism and communism","WWI debts","Nuclear arms race in Asia"], answer:"Ideological conflict between capitalism and communism" },
  { id:105, schoolType:"high", level:"A Level", subject:"History",      question:"The Bretton Woods Agreement (1944) established which institution?", options:["The United Nations","The IMF and World Bank","NATO","The League of Nations"], answer:"The IMF and World Bank" },
]

export default questions