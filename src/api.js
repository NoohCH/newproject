export const mockQuestions = {
  physics: [
    {
      id: 1,
      question: "What is the SI unit of electric flux?",
      options: ["Weber", "Volt-meter", "Newton-meter squared per Coulomb", "Both B and C"],
      correct: 3,
    },
    {
      id: 2,
      question: "Which electromagnetic wave is used in radar systems?",
      options: ["Infrared rays", "Ultraviolet rays", "Microwaves", "X-rays"],
      correct: 2,
    },
    {
      id: 3,
      question: "The phenomenon of photoelectric effect was explained by:",
      options: ["Max Planck", "Albert Einstein", "Niels Bohr", "Heinrich Hertz"],
      correct: 1,
    },
    {
      id: 4,
      question: "In a p-n junction diode at equilibrium, which of the following is zero?",
      options: ["Potential difference", "Electric field", "Net current", "Drift velocity"],
      correct: 2,
    },
    {
      id: 5,
      question: "According to Bohr's postulate, angular momentum of an electron in an orbit is an integral multiple of:",
      options: ["h/π", "h/2π", "2π/h", "π/h"],
      correct: 1,
    }
  ],
  chemistry: [
    {
      id: 1,
      question: "Which of the following is a crystalline solid?",
      options: ["Glass", "Rubber", "Plastic", "Quartz"],
      correct: 3,
    },
    {
      id: 2,
      question: "The unit of rate constant for a first-order reaction is:",
      options: ["mol L⁻¹ s⁻¹", "s⁻¹", "L mol⁻¹ s⁻¹", "L² mol⁻² s⁻¹"],
      correct: 1,
    },
    {
      id: 3,
      question: "Which gas is evolved when zinc reacts with dilute sulfuric acid?",
      options: ["Oxygen", "Chlorine", "Hydrogen", "Sulfur dioxide"],
      correct: 2,
    },
    {
      id: 4,
      question: "The IUPAC name of CH3-CH2-CHO is:",
      options: ["Propanone", "Propanal", "Propanol", "Propanoic acid"],
      correct: 1,
    },
    {
      id: 5,
      question: "Which vitamin is responsible for the coagulation of blood?",
      options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin K"],
      correct: 3,
    }
  ],
  mathematics: [
    {
      id: 1,
      question: "If A is a matrix of order 3x3, then |kA| is equal to:",
      options: ["k|A|", "k²|A|", "k³|A|", "3k|A|"],
      correct: 2,
    },
    {
      id: 2,
      question: "The derivative of sin(x²) with respect to x is:",
      options: ["cos(x²)", "2x cos(x²)", "-2x cos(x²)", "2x sin(x²)"],
      correct: 1,
    },
    {
      id: 3,
      question: "The value of ∫e^x (f(x) + f'(x)) dx is:",
      options: ["e^x f(x) + C", "e^x f'(x) + C", "f(x) + C", "e^x + C"],
      correct: 0,
    },
    {
      id: 4,
      question: "The distance of the point (1, 2, 3) from the origin is:",
      options: ["√12", "√14", "√16", "√20"],
      correct: 1,
    },
    {
      id: 5,
      question: "Two events A and B are independent if P(A ∩ B) is equal to:",
      options: ["P(A) + P(B)", "P(A) - P(B)", "P(A) × P(B)", "P(A) / P(B)"],
      correct: 2,
    }
  ]
};

// Simulated API calls
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchSubjects = async () => {
  await delay(500);
  return [
    { id: 'physics', title: 'Physics', icon: 'Atom', totalQuestions: 5, color: '#ec4899' },
    { id: 'chemistry', title: 'Chemistry', icon: 'FlaskConical', totalQuestions: 5, color: '#10b981' },
    { id: 'mathematics', title: 'Mathematics', icon: 'Calculator', totalQuestions: 5, color: '#3b82f6' }
  ];
};

export const fetchQuestions = async (subjectId) => {
  await delay(800);
  const data = mockQuestions[subjectId];
  if (!data) throw new Error("Subject not found");
  return data;
};

// Simulate saving quiz results
export const saveQuizResult = async (studentId, subjectId, score, total) => {
  await delay(600);
  const result = {
    id: Math.random().toString(36).substr(2, 9),
    studentId,
    subjectId,
    score,
    total,
    date: new Date().toISOString()
  };
  
  // In a real app, this would go to a database
  const existingResults = JSON.parse(localStorage.getItem(`quiz_results_${studentId}`) || '[]');
  localStorage.setItem(`quiz_results_${studentId}`, JSON.stringify([...existingResults, result]));
  return result;
};

export const fetchStudentResults = async (studentId) => {
  await delay(400);
  return JSON.parse(localStorage.getItem(`quiz_results_${studentId}`) || '[]');
};
