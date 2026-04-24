import { TestData, DashboardStats } from '@/types';

export const MOCK_READING_TEST: TestData = {
  id: 'test-reading-1',
  title: 'Academic Reading Practice Test 1',
  type: 'READING',
  difficulty: 'BAND_45_65',
  duration: 3600,
  isFree: true,
  sections: [
    {
      id: 'section-1',
      skill: 'READING',
      title: 'Reading Passage 1',
      duration: 1200,
      order: 1,
      passage: `<h2>The Rise of Vertical Farming</h2>
<p>Vertical farming, the practice of growing crops in vertically stacked layers, has emerged as a revolutionary approach to agriculture in the 21st century. As the global population continues to surge toward an estimated 9.7 billion by 2050, traditional farming methods face unprecedented challenges including land scarcity, water shortages, and the unpredictable effects of climate change.</p>

<p>The concept of vertical farming was first proposed by Dickson Despommier, a professor of environmental health sciences at Columbia University, in 1999. Despommier envisioned towering skyscrapers filled with crops that could feed entire urban populations. His initial designs called for 30-story buildings that could produce enough food to feed 50,000 people.</p>

<p>Modern vertical farms typically employ one of three growing systems: hydroponics, aeroponics, or aquaponics. Hydroponics involves growing plants in nutrient-rich water solutions without soil. Aeroponics takes this further by suspending plants in air and misting their roots with nutrient solutions. Aquaponics combines fish farming with plant cultivation, using fish waste as a natural fertiliser for the plants.</p>

<p>One of the most significant advantages of vertical farming is its dramatically reduced water usage. Compared to traditional agriculture, vertical farms use up to 95% less water. This is achieved through closed-loop irrigation systems that recycle water continuously. In a world where agriculture accounts for approximately 70% of global freshwater consumption, this efficiency is particularly valuable.</p>

<p>However, vertical farming is not without its critics. The most significant challenge is the enormous energy requirement. Artificial lighting, climate control, and irrigation systems all demand substantial electricity. Critics argue that unless powered by renewable energy, vertical farms may actually increase carbon emissions compared to conventional farming. The initial capital investment is also considerably higher than traditional farming operations.</p>

<p>Despite these challenges, the vertical farming industry has attracted significant investment. In 2021, the global vertical farming market was valued at approximately $5.5 billion, with projections suggesting it could reach $35 billion by 2030. Major companies like AeroFarms, Plenty, and Bowery Farming have raised hundreds of millions of dollars in venture capital.</p>

<p>The technology continues to evolve rapidly. Recent advances in LED lighting have significantly reduced energy costs, while artificial intelligence is being used to optimise growing conditions. Some facilities now use machine learning algorithms to adjust temperature, humidity, and light levels in real-time, maximising crop yields while minimising resource consumption.</p>`,
      questions: [
        {
          id: 'q1',
          type: 'TRUE_FALSE_NOT_GIVEN',
          text: 'Vertical farming was first conceptualised in the early 2000s.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'],
          correctAnswer: 'FALSE',
          explanation: 'The passage states it was proposed in 1999, not the early 2000s.',
          order: 1,
          points: 1,
        },
        {
          id: 'q2',
          type: 'TRUE_FALSE_NOT_GIVEN',
          text: 'Despommier\'s original designs were for buildings of 30 stories.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'],
          correctAnswer: 'TRUE',
          explanation: 'The passage states "His initial designs called for 30-story buildings".',
          order: 2,
          points: 1,
        },
        {
          id: 'q3',
          type: 'TRUE_FALSE_NOT_GIVEN',
          text: 'Aquaponics is the most commonly used system in vertical farms.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'],
          correctAnswer: 'NOT GIVEN',
          explanation: 'The passage describes three systems but does not state which is most common.',
          order: 3,
          points: 1,
        },
        {
          id: 'q4',
          type: 'MCQ',
          text: 'According to the passage, vertical farms use up to ____ less water than traditional agriculture.',
          options: ['70%', '85%', '95%', '99%'],
          correctAnswer: '95%',
          explanation: 'The passage states "vertical farms use up to 95% less water".',
          order: 4,
          points: 1,
        },
        {
          id: 'q5',
          type: 'MCQ',
          text: 'What percentage of global freshwater is used for agriculture?',
          options: ['Approximately 50%', 'Approximately 60%', 'Approximately 70%', 'Approximately 80%'],
          correctAnswer: 'Approximately 70%',
          explanation: 'The passage states "agriculture accounts for approximately 70% of global freshwater consumption".',
          order: 5,
          points: 1,
        },
        {
          id: 'q6',
          type: 'SENTENCE_COMPLETION',
          text: 'The biggest challenge facing vertical farming is the large ____.',
          options: [],
          correctAnswer: 'energy requirement',
          explanation: 'The passage states "The most significant challenge is the enormous energy requirement".',
          order: 6,
          points: 1,
        },
        {
          id: 'q7',
          type: 'MCQ',
          text: 'In 2021, the vertical farming market was valued at approximately:',
          options: ['$3.5 billion', '$5.5 billion', '$15 billion', '$35 billion'],
          correctAnswer: '$5.5 billion',
          explanation: 'The passage states it was valued at approximately $5.5 billion in 2021.',
          order: 7,
          points: 1,
        },
        {
          id: 'q8',
          type: 'TRUE_FALSE_NOT_GIVEN',
          text: 'LED lighting has helped reduce energy costs in vertical farming.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'],
          correctAnswer: 'TRUE',
          explanation: 'The passage states "Recent advances in LED lighting have significantly reduced energy costs".',
          order: 8,
          points: 1,
        },
        {
          id: 'q9',
          type: 'SENTENCE_COMPLETION',
          text: 'Some vertical farms use ____ algorithms to adjust growing conditions automatically.',
          options: [],
          correctAnswer: 'machine learning',
          explanation: 'The passage mentions "machine learning algorithms to adjust temperature, humidity, and light levels".',
          order: 9,
          points: 1,
        },
        {
          id: 'q10',
          type: 'MATCHING_HEADINGS',
          text: 'Which growing system uses fish waste to fertilise plants?',
          options: ['Hydroponics', 'Aeroponics', 'Aquaponics', 'Traditional farming'],
          correctAnswer: 'Aquaponics',
          explanation: 'The passage states aquaponics "combines fish farming with plant cultivation, using fish waste as a natural fertiliser".',
          order: 10,
          points: 1,
        },
      ],
    },
  ],
};

export const MOCK_FULL_TEST: TestData = {
  id: 'test-full-1',
  title: 'IELTS Academic Full Mock Test 1',
  type: 'FULL_MOCK',
  difficulty: 'BAND_45_65',
  duration: 9000,
  isFree: true,
  sections: [
    {
      ...MOCK_READING_TEST.sections[0],
      id: 'full-section-reading',
      title: 'Reading Section',
      duration: 3600,
    },
  ],
};

export const MOCK_TESTS: TestData[] = [
  MOCK_READING_TEST,
  MOCK_FULL_TEST,
  {
    id: 'test-listening-1',
    title: 'Listening Practice Test 1',
    type: 'LISTENING',
    difficulty: 'BAND_45_65',
    duration: 1800,
    isFree: true,
    sections: [],
  },
  {
    id: 'test-reading-2',
    title: 'Academic Reading Test 2 - Advanced',
    type: 'READING',
    difficulty: 'BAND_65_8',
    duration: 3600,
    isFree: false,
    sections: [],
  },
];

export const MOCK_DASHBOARD_STATS: DashboardStats = {
  overallBand: 6.5,
  listening: 7.0,
  reading: 6.5,
  writing: 6.0,
  speaking: 6.5,
  testsCompleted: 12,
  streak: 7,
  xp: 2450,
  weeklyProgress: [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 60 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 90 },
    { day: 'Fri', minutes: 55 },
    { day: 'Sat', minutes: 120 },
    { day: 'Sun', minutes: 40 },
  ],
  skillProgress: [
    { skill: 'Listening', band: 7.0, change: 0.5 },
    { skill: 'Reading', band: 6.5, change: 0.5 },
    { skill: 'Writing', band: 6.0, change: 0.0 },
    { skill: 'Speaking', band: 6.5, change: 0.5 },
  ],
  recentActivity: [
    { id: '1', type: 'mock_test', title: 'Full Mock Test 3', score: 6.5, date: '2025-04-20' },
    { id: '2', type: 'writing', title: 'Task 2: Education Essay', score: 6.0, date: '2025-04-19' },
    { id: '3', type: 'speaking', title: 'Part 2: Describe a place', score: 7.0, date: '2025-04-18' },
    { id: '4', type: 'practice', title: 'Reading: T/F/NG Practice', score: 8.0, date: '2025-04-17' },
    { id: '5', type: 'mock_test', title: 'Listening Practice 2', score: 7.0, date: '2025-04-16' },
  ],
};

export const WRITING_PROMPTS = {
  TASK_1: [
    {
      id: 'w1-1',
      prompt: 'The chart below shows the percentage of households in owned and rented accommodation in England and Wales between 1918 and 2011. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      type: 'TASK_1' as const,
    },
    {
      id: 'w1-2',
      prompt: 'The maps below show the centre of a small town called Islip as it is now, and plans for its development. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      type: 'TASK_1' as const,
    },
  ],
  TASK_2: [
    {
      id: 'w2-1',
      prompt: 'Some people think that the best way to reduce crime is to give longer prison sentences. Others, however, believe there are better alternative ways of reducing crime. Discuss both views and give your opinion.',
      type: 'TASK_2' as const,
    },
    {
      id: 'w2-2',
      prompt: 'In some countries, an increasing number of people are suffering from health problems as a result of eating too much fast food. It is therefore necessary for governments to impose a higher tax on this kind of food. To what extent do you agree or disagree with this opinion?',
      type: 'TASK_2' as const,
    },
  ],
};

export const SPEAKING_TOPICS = {
  PART_1: [
    { id: 'sp1-1', topic: 'Work or Studies', questions: ['Do you work or are you a student?', 'What do you like about your work/studies?', 'Would you like to change your job/course in the future?'] },
    { id: 'sp1-2', topic: 'Hometown', questions: ['Where is your hometown?', 'What do you like about it?', 'Has it changed much in recent years?'] },
  ],
  PART_2: [
    { id: 'sp2-1', topic: 'Describe a book you have recently read', description: 'You should say:\n- what the book was about\n- why you decided to read it\n- what you learned from it\nand explain whether you would recommend it to others.' },
    { id: 'sp2-2', topic: 'Describe a place you would like to visit', description: 'You should say:\n- where the place is\n- how you know about it\n- what you would do there\nand explain why you would like to visit it.' },
  ],
  PART_3: [
    { id: 'sp3-1', topic: 'Reading habits', questions: ['Do you think reading is important? Why?', 'How has technology changed the way people read?', 'What are the differences between reading a book and watching a movie?'] },
    { id: 'sp3-2', topic: 'Travel and Tourism', questions: ['How has tourism affected your country?', 'What are the advantages and disadvantages of tourism?', 'Do you think international travel will increase in the future?'] },
  ],
};

export const SAMPLE_FLASHCARDS = [
  { id: 'fc1', word: 'Ubiquitous', definition: 'Present, appearing, or found everywhere', example: 'Mobile phones have become ubiquitous in modern society.', bandLevel: 'BAND_65_8' as const, category: 'Academic' },
  { id: 'fc2', word: 'Exacerbate', definition: 'To make a problem, bad situation, or negative feeling worse', example: 'The drought exacerbated the food shortage.', bandLevel: 'BAND_65_8' as const, category: 'Academic' },
  { id: 'fc3', word: 'Mitigate', definition: 'To make less severe, serious, or painful', example: 'Planting trees can help mitigate the effects of climate change.', bandLevel: 'BAND_45_65' as const, category: 'Academic' },
  { id: 'fc4', word: 'Paradigm', definition: 'A typical example or pattern of something', example: 'The discovery shifted the scientific paradigm.', bandLevel: 'BAND_65_8' as const, category: 'Academic' },
  { id: 'fc5', word: 'Sustainable', definition: 'Able to be maintained at a certain rate or level', example: 'We need to find more sustainable sources of energy.', bandLevel: 'BAND_45_65' as const, category: 'Environment' },
];
