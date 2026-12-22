// Political Science objective questions (from the original project seed).
import type { QuizChapter, QuizQuestion } from '../types';

export const QUIZ_CHAPTERS: QuizChapter[] = [
  {
    "id": "power-sharing",
    "subject": "political-science",
    "title": "Power Sharing",
    "description": "Majoritarianism in Sri Lanka, accommodation in Belgium, and forms of power sharing in modern democracies.",
    "mode": "mcq"
  },
  {
    "id": "federalism",
    "subject": "political-science",
    "title": "Federalism",
    "description": "Union, State, and Concurrent Lists, linguistic states, decentralisation, and the Panchayati Raj system.",
    "mode": "mcq"
  },
  {
    "id": "political-parties",
    "subject": "political-science",
    "title": "Political Parties",
    "description": "Recognised national and state parties, party systems, internal democracy, and reforms.",
    "mode": "mcq"
  },
  {
    "id": "outcomes-of-democracy",
    "subject": "political-science",
    "title": "Outcomes of Democracy",
    "description": "Accountable, responsive, and legitimate government; economic growth, inequality, and social diversity.",
    "mode": "mcq"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "id": "pol-fed-1",
    "chapterId": "federalism",
    "prompt": "Which subject is included in the Union List under the Indian Constitution?",
    "options": [
      "Police and public order",
      "Defence of the country",
      "Agriculture",
      "Local government"
    ],
    "answer": "Defence of the country",
    "explanation": "Defence, foreign affairs, banking, and currency are exclusively under the Union List."
  },
  {
    "id": "pol-fed-2",
    "chapterId": "federalism",
    "prompt": "What type of federation is India?",
    "options": [
      "Coming together federation",
      "Holding together federation",
      "Unitary confederation",
      "Regional alliance"
    ],
    "answer": "Holding together federation",
    "explanation": "India divided power between the Union and constituent states as a holding together federation."
  },
  {
    "id": "pol-fed-3",
    "chapterId": "federalism",
    "prompt": "How many languages are recognised as Scheduled Languages in the Eighth Schedule?",
    "options": [
      "18 languages",
      "20 languages",
      "22 languages",
      "24 languages"
    ],
    "answer": "22 languages",
    "explanation": "The Constitution recognises 22 languages in the Eighth Schedule, including Hindi."
  },
  {
    "id": "pol-fed-4",
    "chapterId": "federalism",
    "prompt": "Which Constitutional Amendment strengthened Panchayati Raj in 1992?",
    "options": [
      "42nd Amendment",
      "61st Amendment",
      "73rd Amendment",
      "86th Amendment"
    ],
    "answer": "73rd Amendment",
    "explanation": "The 73rd Amendment gave constitutional status to rural local self-government."
  },
  {
    "id": "pol-fed-5",
    "chapterId": "federalism",
    "prompt": "Subjects like education, forests, and marriage fall under which list?",
    "options": [
      "Union List",
      "State List",
      "Concurrent List",
      "Residuary List"
    ],
    "answer": "Concurrent List",
    "explanation": "Both Union and State governments can legislate on Concurrent List subjects."
  },
  {
    "id": "pol-fed-6",
    "chapterId": "federalism",
    "prompt": "Who acts as the umpire if a dispute arises between levels of government?",
    "options": [
      "The President",
      "The Supreme Court",
      "Election Commission",
      "Speaker of Lok Sabha"
    ],
    "answer": "The Supreme Court",
    "explanation": "The highest court interprets the Constitution and resolves Centre–State disputes."
  },
  {
    "id": "pol-fed-7",
    "chapterId": "federalism",
    "prompt": "What percentage of seats in local government bodies are reserved for women?",
    "options": [
      "At least one-fourth (25%)",
      "At least one-third (33%)",
      "Half (50%)",
      "One-fifth (20%)"
    ],
    "answer": "At least one-third (33%)",
    "explanation": "At least one-third of all positions in Panchayats and Municipalities are reserved for women."
  },
  {
    "id": "pol-fed-8",
    "chapterId": "federalism",
    "prompt": "Who is the political head of a Municipal Corporation?",
    "options": [
      "District Collector",
      "Mayor",
      "Sarpanch",
      "Block Officer"
    ],
    "answer": "Mayor",
    "explanation": "The Mayor heads the Municipal Corporation while the Municipal Chairperson leads a Municipality."
  },
  {
    "id": "pol-fed-9",
    "chapterId": "federalism",
    "prompt": "Who has the power to make laws on residuary subjects such as cyber laws?",
    "options": [
      "State Governments",
      "Union Government",
      "Gram Sabha",
      "High Courts"
    ],
    "answer": "Union Government",
    "explanation": "Subjects not listed in the three lists fall under residuary powers of the Union Government."
  },
  {
    "id": "pol-fed-10",
    "chapterId": "federalism",
    "prompt": "Which body conducts elections to Panchayats and Municipalities?",
    "options": [
      "Election Commission of India",
      "State Election Commission",
      "Finance Commission",
      "Ministry of Home Affairs"
    ],
    "answer": "State Election Commission",
    "explanation": "Every state has an independent State Election Commission for local body elections."
  },
  {
    "id": "pol-ps-1",
    "chapterId": "power-sharing",
    "prompt": "Power sharing among Legislature, Executive, and Judiciary is called:",
    "options": [
      "Vertical division of power",
      "Horizontal distribution of power",
      "Coalition governance",
      "Community government"
    ],
    "answer": "Horizontal distribution of power",
    "explanation": "Horizontal power sharing places different organs at the same level for checks and balances."
  },
  {
    "id": "pol-ps-2",
    "chapterId": "power-sharing",
    "prompt": "In which country was a \"community government\" elected by language groups?",
    "options": [
      "Sri Lanka",
      "Belgium",
      "France",
      "Switzerland"
    ],
    "answer": "Belgium",
    "explanation": "Belgium created a community government for Dutch, French, and German speakers."
  },
  {
    "id": "pol-ps-3",
    "chapterId": "power-sharing",
    "prompt": "In 1956, Sri Lanka passed an Act recognising which language as the only official language?",
    "options": [
      "Tamil",
      "Sinhala",
      "English",
      "Pali"
    ],
    "answer": "Sinhala",
    "explanation": "The 1956 Act established Sinhala supremacy, marginalising Tamil-speaking citizens."
  },
  {
    "id": "pol-ps-4",
    "chapterId": "power-sharing",
    "prompt": "Which reason for power sharing stresses that it reduces the possibility of social conflict?",
    "options": [
      "Moral reason",
      "Prudential reason",
      "Constitutional veto",
      "Economic reason"
    ],
    "answer": "Prudential reason",
    "explanation": "Prudential reasons calculate better outcomes such as stability and reduced conflict."
  },
  {
    "id": "pol-ps-5",
    "chapterId": "power-sharing",
    "prompt": "Which city was chosen as the headquarters of the European Union?",
    "options": [
      "Paris",
      "Geneva",
      "Brussels",
      "Amsterdam"
    ],
    "answer": "Brussels",
    "explanation": "Brussels is both Belgium’s capital and the EU headquarters."
  },
  {
    "id": "pol-ps-6",
    "chapterId": "power-sharing",
    "prompt": "How many times was the Belgian Constitution amended between 1970 and 1993?",
    "options": [
      "Two times",
      "Three times",
      "Four times",
      "Six times"
    ],
    "answer": "Four times",
    "explanation": "Four amendments crafted Belgium’s unique power-sharing model."
  },
  {
    "id": "pol-ps-7",
    "chapterId": "power-sharing",
    "prompt": "The system of checks and balances ensures that:",
    "options": [
      "Judiciary controls the parliament",
      "No single organ exercises unlimited power",
      "Only the central government makes laws",
      "Elections happen every year"
    ],
    "answer": "No single organ exercises unlimited power",
    "explanation": "Each organ checks the others, creating a balance of power among institutions."
  },
  {
    "id": "pol-ps-8",
    "chapterId": "power-sharing",
    "prompt": "A coalition government formed by two or more political parties represents power sharing among:",
    "options": [
      "Organs of government",
      "Different social tiers",
      "Political parties and pressure groups",
      "Union Territories"
    ],
    "answer": "Political parties and pressure groups",
    "explanation": "Competition and alliances among parties share power directly across diverse voters."
  },
  {
    "id": "pol-ps-9",
    "chapterId": "power-sharing",
    "prompt": "What percentage of Belgium’s population lived in the Flemish region?",
    "options": [
      "40%",
      "50%",
      "59%",
      "74%"
    ],
    "answer": "59%",
    "explanation": "59% live in Flemish speaking Dutch, while 40% live in Wallonia speaking French."
  },
  {
    "id": "pol-ps-10",
    "chapterId": "power-sharing",
    "prompt": "Why is power sharing described as the \"very spirit of democracy\"?",
    "options": [
      "It speeds up emergency laws",
      "It gives citizens a right to be consulted",
      "It removes all opposition",
      "It abolishes state legislatures"
    ],
    "answer": "It gives citizens a right to be consulted",
    "explanation": "That is the moral reason: people affected by decisions must have a say in them."
  },
  {
    "id": "pol-pp-1",
    "chapterId": "political-parties",
    "prompt": "Which authority recognises national and state political parties in India?",
    "options": [
      "Parliament",
      "Supreme Court",
      "Election Commission of India",
      "NITI Aayog"
    ],
    "answer": "Election Commission of India",
    "explanation": "The Election Commission registers parties and grants official symbols."
  },
  {
    "id": "pol-pp-2",
    "chapterId": "political-parties",
    "prompt": "Which country is an example of a two-party system?",
    "options": [
      "India",
      "China",
      "United States of America",
      "France"
    ],
    "answer": "United States of America",
    "explanation": "Power alternates mainly between the Democratic and Republican parties in the USA."
  },
  {
    "id": "pol-pp-3",
    "chapterId": "political-parties",
    "prompt": "What does an \"anti-defection law\" prevent?",
    "options": [
      "Citizens from voting twice",
      "Elected MLAs/MPs from changing parties for personal gain",
      "Parties from holding rallies",
      "Independent candidates from running"
    ],
    "answer": "Elected MLAs/MPs from changing parties for personal gain",
    "explanation": "Constitutional amendment removes legislators who defect from their winning party."
  },
  {
    "id": "pol-pp-4",
    "chapterId": "political-parties",
    "prompt": "Which of these is a challenge commonly faced by political parties?",
    "options": [
      "Too many independent courts",
      "Lack of internal democracy",
      "Mandatory public funding",
      "Fixed party manifestos"
    ],
    "answer": "Lack of internal democracy",
    "explanation": "Power often concentrates in the hands of a few top leaders with few internal elections."
  },
  {
    "id": "pol-pp-5",
    "chapterId": "political-parties",
    "prompt": "A party that secures at least 6% of the total votes in Lok Sabha or Assembly elections in four States and wins at least four Lok Sabha seats is recognised as a:",
    "options": [
      "State Party",
      "National Party",
      "Local Alliance",
      "Pressure Group"
    ],
    "answer": "National Party",
    "explanation": "These vote-share and seat criteria (as in the NCERT textbook) qualify a party for national recognition."
  },
  {
    "id": "pol-od-1",
    "chapterId": "outcomes-of-democracy",
    "prompt": "The most basic outcome of a democracy is that it produces a government that is:",
    "options": [
      "Fastest in lawmaking",
      "Accountable, responsive, and legitimate",
      "Free from all debate",
      "Run by a single leader"
    ],
    "answer": "Accountable, responsive, and legitimate",
    "explanation": "Citizens choose their rulers and expect transparent, accountable decision-making."
  },
  {
    "id": "pol-od-2",
    "chapterId": "outcomes-of-democracy",
    "prompt": "Which quality makes democratic decision-making \"transparent\"?",
    "options": [
      "Secret executive decrees",
      "Citizens can examine the process of decision-making",
      "Banning public criticism",
      "Single-party ballots"
    ],
    "answer": "Citizens can examine the process of decision-making",
    "explanation": "Right to know and public procedures allow citizens to inspect how laws are made."
  },
  {
    "id": "pol-od-3",
    "chapterId": "outcomes-of-democracy",
    "prompt": "Compared to dictatorships, democracies stand much superior in promoting:",
    "options": [
      "Instant censorship",
      "Dignity and freedom of the individual",
      "Military expansion",
      "Eliminating elections"
    ],
    "answer": "Dignity and freedom of the individual",
    "explanation": "Equal rights and respect for every citizen are core strengths of democracy."
  },
  {
    "id": "pol-od-4",
    "chapterId": "outcomes-of-democracy",
    "prompt": "In a democracy, rule by the majority means:",
    "options": [
      "Only one religion can govern",
      "Every decision must consider minority views too",
      "Minorities cannot vote",
      "Courts must obey parliament"
    ],
    "answer": "Every decision must consider minority views too",
    "explanation": "Majority rule is temporary and different persons or groups can form a majority."
  },
  {
    "id": "pol-od-5",
    "chapterId": "outcomes-of-democracy",
    "prompt": "What is a key indicator that expectations from democracy never end?",
    "options": [
      "Voter turnout drops to zero",
      "People complain and demand better governance",
      "No new laws are proposed",
      "One party stays forever"
    ],
    "answer": "People complain and demand better governance",
    "explanation": "Public scrutiny shows citizens value their rights and expect continuous improvement."
  }
];
