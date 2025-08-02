import React, { useState } from 'react';
import './styles/Prepzone.css';
import microsoft from './images/microsoft.jpg'
import accenture from  './images/accenture.jpg'
import adobe from './images/adobe.webp'
import amazon from  './images/amazon.jpg'
import apple from  './images/apple.jpg'
import cognizant from  './images/cogniizant.jpg'
import facebook from './images/facebook.webp'
import google from './images/google.jpg'
import ibm from './images/ibm.jpg'
import intel from './images/intel.jpg'
import netflix from './images/netflix.webp'
import tcs from './images/tcs.jpg'
import tesla from './images/tesla.jpg'
import wipro from './images/wipro.webp'

const companyData = [
  {
    id: 1,
    name: 'Microsoft',
    image: microsoft,
    profile: 'Microsoft is a leader in software, services, devices, and solutions.',
    faqs: [
      'How do you manage a project with tight deadlines?',
      'Describe a time you innovated a solution.',
    ],
    jobRoles: ['Software Engineer', 'Cloud Solutions Architect'],
    package: '$120,000 - $150,000',
    tips: [
      'Understand Microsoft\'s products and services.',
      'Prepare for behavioral and technical interviews.',
    ],
    technicalquestions: [
      'What is the difference between a stack and a queue?',
      'Explain how garbage collection works in C#.',
      'How would you optimize a web application for better performance?',
      'Describe a situation where you had to debug a complex issue in a large system.',
      'What is polymorphism and how is it implemented in object-oriented programming?',
    ],
    behavioralquestions: [
      'Tell me about a time you worked on a team to solve a challenging problem.',
      'How do you handle feedback, especially when it is critical?',
      'Describe a time when you had to deal with a difficult team member.',
      'Can you tell me about a time when you had to prioritize multiple tasks under a tight deadline?',
      'Describe a project where you had to work with a cross-functional team to achieve a goal.',
    ],
    additionalquestions: [
      'Why do you want to work at Microsoft?',
      'How do you stay up-to-date with the latest technology trends?',
      'Tell me about a project where you introduced a new technology or tool to improve the process.',
      'What steps do you take to ensure the security of an application you’re working on?',
      'How do you handle situations where you don’t have all the answers during a problem-solving session?',
    ],
    leadershipprinciples: [
      'Customer Obsession: Tell me about a time you went above and beyond for a customer.',
      'Deliver Results: How do you ensure you meet deadlines when working on a project?',
      'Hire and Develop the Best: How do you evaluate talent and foster team growth?',
      'Think Big: Can you share an example where you proposed a large-scale idea?',
      'Learn and Be Curious: How do you continue learning after completing formal education?',
    ]
    
  },
  {
    id: 2,
    name: 'Google',
    image: google,
    profile: 'Google focuses on innovation and cutting-edge technology.',
    faqs: [
      'How would you improve Google Search?',
      'Explain a time you solved a difficult problem.',
    ],
    jobRoles: ['Software Developer', 'Data Scientist'],
    package: '$130,000 - $160,000',
    tips: [
      'Practice coding problems on platforms like LeetCode.',
      'Understand Google\'s culture and values.',
    ],
    technicalquestions: [
      'How would you explain the concept of Big O notation?',
      'What is the difference between HTTP and HTTPS?',
      'How does Google search indexing work?',
      'Explain the process of garbage collection in Java.',
      'Describe how a binary search tree works and provide an example.',
    ],
    behavioralquestions: [
      'Tell me about a time you solved a problem creatively.',
      'How do you handle stressful situations?',
      'Describe a time when you took initiative to solve an issue.',
      'Tell me about a time when you made a mistake and how you handled it.',
      'How do you prioritize tasks when you have multiple deadlines?',
    ],
    additionalquestions: [
      'Why do you want to work at Google?',
      'What motivates you to perform at your best?',
      'Describe a situation where you had to work with limited resources.',
      'How do you approach building scalable applications?',
      'What is your approach to testing and ensuring code quality?',
    ],
    leadershipprinciples: [
      'Think 10x: How do you approach problem-solving?',
      'Focus on the user: Tell me how you ensure the user experience is top-notch.',
      'Bias for action: Give me an example of when you acted quickly to make an impact.',
      'Googleyness: How do you ensure diversity and inclusion within your team?',
      'Continuous improvement: How do you handle failure and what steps do you take to learn from it?',
    ]
  },
  {
    id: 3,
    name: 'Amazon',
    image: amazon,
    profile: 'Amazon is a global leader in e-commerce and cloud computing.',
    faqs: [
      'Describe a time you showed leadership.',
      'How would you handle a system outage?',
    ],
    jobRoles: ['SDE', 'Operations Manager'],
    package: '$110,000 - $140,000',
    tips: [
      'Focus on Amazon\'s leadership principles.',
      'Prepare for both technical and situational questions.',
    ],
    technicalquestions: [
      'How would you implement a thread-safe singleton pattern?',
      'Explain the difference between a hash map and a hash table.',
      'Describe how you would design a URL shortening service.',
      'What is Amazon DynamoDB and how is it different from traditional relational databases?',
      'Explain the CAP theorem and how it applies to distributed systems.',
    ],
    behavioralquestions: [
      'Tell me about a time you worked in a fast-paced environment.',
      'Describe a time when you had to challenge the status quo.',
      'Tell me about a time when you had to handle a difficult customer.',
      'How do you make decisions when you don’t have enough information?',
      'Describe a time when you had to quickly learn a new skill for a project.',
    ],
    additionalquestions: [
      'Why Amazon?',
      'What do you think sets Amazon apart from other tech companies?',
      'Tell me about a time you worked on a project with tight deadlines.',
      'How do you prioritize competing tasks?',
      'What are your thoughts on Amazon’s leadership principles?',
    ],
    leadershipprinciples: [
      'Customer Obsession: Tell me about a time you advocated for the customer.',
      'Ownership: Can you describe a situation where you took ownership of a project?',
      'Invent and Simplify: Tell me about a time you made a process more efficient.',
      'Hire and Develop the Best: How do you develop others on your team?',
      'Deliver Results: How do you handle setbacks while trying to achieve a goal?',
    ]
  },
  {
    id: 4,
    name: 'Apple',
    image: apple,
    profile: 'Apple designs and creates innovative consumer electronics.',
    faqs: [
      'Explain a time you worked in a team under pressure.',
      'How would you improve Apple\'s products?',
    ],
    jobRoles: ['Hardware Engineer', 'UI/UX Designer'],
    package: '$120,000 - $150,000',
    tips: [
      'Focus on design and innovation.',
      'Be prepared to discuss past projects in detail.',
    ],
    technicalquestions: [
      'How does the iOS app lifecycle work?',
      'What is the difference between a deep copy and a shallow copy in programming?',
      'Explain how Apple’s Handoff feature works.',
      'What is the difference between synchronous and asynchronous programming?',
      'Describe how the memory management works in Objective-C or Swift.',
    ],
    behavioralquestions: [
      'Tell me about a time when you had to work under tight deadlines.',
      'Describe a time when you had to deal with a difficult team member.',
      'Tell me about a time you made a decision that had a major impact.',
      'Tell me about a situation where you had to manage multiple priorities.',
      'How do you handle pressure when working on a high-stakes project?',
    ],
    additionalquestions: [
      'Why do you want to work at Apple?',
      'What is your favorite Apple product and why?',
      'Tell me about a time when you demonstrated innovation.',
      'How do you ensure the security and privacy of user data in your applications?',
      'What do you think sets Apple apart from other tech companies?',
    ],
    leadershipprinciples: [
      'Think Different: Tell me about a time when you thought outside the box to solve a problem.',
      'Simplicity: How do you balance simplicity with functionality in your work?',
      'Customer Experience: How do you ensure that the user experience is always top of mind?',
      'Collaboration: Tell me about a time you worked with a cross-functional team to launch a product.',
      'Excellence: What steps do you take to ensure the highest quality in your work?',
    ]
  },
  {
    id: 5,
    name: 'Facebook',
    image: facebook,
    profile: 'Facebook connects billions of people worldwide through social media.',
    faqs: [
      'Describe your experience with large-scale systems.',
      'How do you stay updated with technology trends?',
    ],
    jobRoles: ['Software Engineer', 'Data Analyst'],
    package: '$120,000 - $150,000',
    tips: [
      'Understand Facebook\'s mission and services.',
      'Prepare for coding and system design interviews.',
    ],
    technicalquestions: [
      'What is the difference between React and Angular?',
      'How would you design a scalable social media platform?',
      'Explain the difference between SQL and NoSQL databases.',
      'What is the time complexity of a binary search?',
      'Explain the concept of closures in JavaScript.',
    ],
    behavioralquestions: [
      'Tell me about a time when you had to work with a challenging team member.',
      'Describe a situation where you had to make a difficult decision.',
      'Tell me about a time you had to influence others to get things done.',
      'How do you manage work-life balance?',
      'Tell me about a time when you had to learn something new quickly.',
    ],
    additionalquestions: [
      'Why do you want to work at Facebook?',
      'What is your approach to solving complex technical problems?',
      'How do you handle tight deadlines on projects?',
      'Tell me about a time when you had to lead a team through change.',
      'What makes you a good fit for Facebook?',
    ],
    leadershipprinciples: [
      'Move Fast: Tell me about a time you took quick action on a project.',
      'Be Bold: Can you share a situation where you took a risk to achieve a goal?',
      'Focus on Impact: How do you prioritize your tasks?',
      'Build Social Value: How do you create products that positively impact society?',
      'Live in the Future: How do you approach innovation?',
    ]
  },
  {
    id: 6,
    name: 'Netflix',
    image: netflix,
    profile: 'Netflix is a leading streaming service with a strong focus on content and technology.',
    faqs: [
      'How would you optimize streaming for low bandwidth?',
      'Explain a time you solved a challenging tech problem.',
    ],
    jobRoles: ['Software Engineer', 'Content Analyst'],
    package: '$110,000 - $140,000',
    tips: [
      'Focus on system optimization and scalability.',
      'Be ready to discuss previous projects and challenges.',
    ],
    technicalquestions: [
      'How does Netflix handle scaling its services?',
      'What is the difference between monolithic and microservices architecture?',
      'Describe the process of video encoding and streaming at scale.',
      'How would you improve the Netflix recommendation algorithm?',
      'What are the key considerations when building a global streaming service?',
    ],
    behavioralquestions: [
      'Tell me about a time you handled a high-pressure situation at work.',
      'Describe a time you went above and beyond for a customer.',
      'Tell me about a time when you had to collaborate with a remote team.',
      'Describe a situation where you had to take a leadership role unexpectedly.',
      'Tell me about a time when you had to make a decision with incomplete information.',
    ],
    additionalquestions: [
      'Why do you want to work at Netflix?',
      'What is your experience with distributed systems?',
      'How do you handle performance optimization for streaming services?',
      'Tell me about a time when you had to innovate to meet customer expectations.',
      'How would you contribute to Netflix’s culture of freedom and responsibility?',
    ],
    leadershipprinciples: [
      'Innovation: Tell me about a time you created a new product or service.',
      'Customer-Centric: How do you ensure the customer experience is prioritized?',
      'Freedom and Responsibility: How do you balance autonomy and accountability?',
      'Continuous Improvement: How do you adapt when faced with failure?',
      'Impact: How do you make sure your team’s work has a measurable impact?',
    ]
  },
  {
    id: 7,
    name: 'Tesla',
    image: tesla,
    profile: 'Tesla is at the forefront of electric vehicles and renewable energy solutions.',
    faqs: [
      'Describe a time you worked on an innovative project.',
      'How do you approach problem-solving in engineering?',
    ],
    jobRoles: ['Mechanical Engineer', 'Electrical Engineer'],
    package: '$120,000 - $150,000',
    tips: [
      'Understand Tesla\'s mission and products.',
      'Be prepared for technical and situational questions.',
    ],
    technicalquestions: [
      'Explain the working principle of an electric motor.',
      'What is regenerative braking, and how does it work in electric vehicles?',
      'How would you optimize the performance of a battery in an electric vehicle?',
      'Explain the differences between lithium-ion and lithium-polymer batteries.',
      'Describe how the Autopilot system in Tesla works.',
    ],
    behavioralquestions: [
      'Tell me about a time when you had to solve a problem with limited resources.',
      'Describe a situation where you had to manage competing priorities.',
      'Tell me about a time when you worked in a fast-paced environment.',
      'How do you handle failure or setbacks in a project?',
      'Tell me about a time when you had to make a difficult decision.',
    ],
    additionalquestions: [
      'Why do you want to work at Tesla?',
      'What excites you most about the electric vehicle industry?',
      'What is your experience with renewable energy solutions?',
      'Tell me about a time when you worked on a groundbreaking or innovative project.',
      'How do you stay up to date with the latest advancements in clean energy technologies?',
    ],
    leadershipprinciples: [
      'Innovation: How have you contributed to bringing new ideas to life?',
      'Sustainability: How do you ensure environmental impact is considered in your projects?',
      'Execution Excellence: How do you deliver results under tight deadlines?',
      'Collaboration: How do you work across teams to achieve common goals?',
      'Risk Taking: Tell me about a time when you took a calculated risk in your career.',
    ]
  },
  {
    id: 8,
    name: 'IBM',
    image:ibm,
    profile: 'IBM is a global leader in IT services and consulting.',
    faqs: [
      'How do you manage data security?',
      'Describe your experience with cloud services.',
    ],
    jobRoles: ['Software Developer', 'IT Consultant'],
    package: '$100,000 - $130,000',
    tips: [
      'Understand IBM\'s services and technologies.',
      'Prepare for both technical and client-facing questions.',
    ],
    technicalquestions: [
      'What is the difference between a monolithic architecture and microservices architecture?',
      'Explain the principles of Object-Oriented Programming.',
      'How would you design a recommendation system?',
      'What is a distributed database and how does it differ from a centralized database?',
      'Explain how caching can improve the performance of a web application.',
    ],
    behavioralquestions: [
      'Tell me about a time you had to lead a team through a challenging project.',
      'Describe a situation when you had to make a decision with limited information.',
      'Tell me about a time when you worked with someone who had a very different working style.',
      'How do you handle situations where you disagree with a colleague?',
      'Tell me about a time when you had to quickly learn a new technology.',
    ],
    additionalquestions: [
      'Why do you want to work at IBM?',
      'How do you stay updated with the latest technology trends?',
      'What is your experience with AI and machine learning?',
      'Tell me about a time you delivered an innovative solution to a problem.',
      'How do you ensure the quality of the code you write?',
    ],
    leadershipprinciples: [
      'Customer First: How do you ensure customer satisfaction in your projects?',
      'Innovation: Can you describe a time you contributed to a major innovation?',
      'Integrity: Tell me about a time when you had to stand by your values in the face of pressure.',
      'Teamwork: Describe how you collaborate with cross-functional teams.',
      'Growth Mindset: How do you learn from failure and mistakes?',
    ]
  },
  {
    id: 9,
    name: 'Adobe',
    image:adobe,
    profile: 'Adobe revolutionizes the way the world engages with ideas and information.',
    faqs: [
      'Describe a project where you improved user experience.',
      'How would you handle a tight project deadline?',
    ],
    jobRoles: ['UI/UX Designer', 'Software Engineer'],
    package: '$110,000 - $140,000',
    tips: [
      'Focus on creativity and innovation.',
      'Be prepared to discuss design principles and tools.',
    ],
  },
  {
    id: 10,
    name: 'Intel',
    image: intel,
    profile: 'Intel is a leader in semiconductor manufacturing and innovation.',
    faqs: [
      'Explain your experience with chip design.',
      'How would you improve semiconductor performance?',
    ],
    jobRoles: ['Hardware Engineer', 'Software Developer'],
    package: '$110,000 - $140,000',
    tips: [
      'Understand Intel\'s products and technology.',
      'Prepare for technical questions on hardware and software.',
    ],
    technicalquestions: [
      'What is the difference between a microprocessor and a microcontroller?',
      'How would you optimize the performance of a CPU?',
      'Explain how memory management works in a multi-core processor.',
      'What is the purpose of a compiler and how does it work?',
      'Describe the process of designing a simple ALU.',
    ],
    behavioralquestions: [
      'Tell me about a time you worked on a team project.',
      'Describe a time when you had to meet a challenging deadline.',
      'How do you approach problem-solving when you don’t have all the information?',
      'Tell me about a time you had to take initiative.',
      'How do you prioritize tasks when working on multiple projects?',
    ],
    additionalquestions: [
      'Why do you want to work at Intel?',
      'What is your experience with hardware and software integration?',
      'Tell me about a time when you worked on a product from concept to launch.',
      'How do you ensure product quality during development?',
      'How do you stay updated with technological advances in the industry?',
    ],
    leadershipprinciples: [
      'Customer Focus: How do you keep customer needs in mind during product development?',
      'Innovation: Tell me about a time you came up with a new idea.',
      'Execution Excellence: How do you ensure your team delivers results?',
      'Collaboration: How do you collaborate with cross-functional teams?',
      'Accountability: Tell me about a time when you took ownership of a mistake.',
    ]
  },
];

const Prepzone = () => {
  const [selectedCompany, setSelectedCompany] = useState(null);

  const handleCompanyClick = (company) => {
    setSelectedCompany(company);
  };

  const handleBackClick = () => {
    setSelectedCompany(null);
  };

  return (
    <div className="preparation-zone">
      <h1>start your journey</h1>
      {!selectedCompany ? (
        <div className="company-list">
          {companyData.map((company) => (
            <div
              key={company.id}
              className="company-card"
              onClick={() => handleCompanyClick(company)}
            >
              <img src={company.image} alt={company.name} className="company-image" />
              <h2>{company.name}</h2>
            </div>
          ))}
        </div>
      ) : (
        <div className="company-details">
          <h2>{selectedCompany.name}</h2>
          <p>{selectedCompany.profile}</p>
          <h3>Job Roles:</h3>
          <ul>
            {selectedCompany.jobRoles.map((role, index) => (
              <li key={index}>{role}</li>
            ))}
          </ul>
          <h3>Package:</h3>
          <p>{selectedCompany.package}</p>
          <h3>FAQs:</h3>
          <ul>
            {selectedCompany.faqs.map((faq, index) => (
              <li key={index}>{faq}</li>
            ))}
          </ul>
          <h3>Tips:</h3>
          <ul>
            {selectedCompany.tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
          <h3>Technical questions:</h3>
          <ul>
            {selectedCompany.technicalquestions.map((tech, index) => (
              <li key={index}>{tech}</li>
            ))}
          </ul>
          <h3>Behavioral questions:</h3>
          <ul>
            {selectedCompany.behavioralquestions.map((beh, index) => (
              <li key={index}>{beh}</li>
            ))}
          </ul>
          <h3>Leadership Principles:</h3>
          <ul>
            {selectedCompany.leadershipprinciples.map((lead, index) => (
              <li key={index}>{lead}</li>
            ))}
          </ul>
          <h3>Additional Questions:</h3>
          <ul>
            {selectedCompany.additionalquestions.map((add, index) => (
              <li key={index}>{add}</li>
            ))}
          </ul>
          <button onClick={handleBackClick} className="back-button">Back</button>
        </div>
      )}
    </div>
  );
};

export default Prepzone;
