const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const User = require('./models/User');  
const bcrypt = require('bcryptjs');

const Student = require('./models/Student');

const TopPlacements = require('./models/TopPlacements');
const Achievement = require('./models/Achievement')


const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());  


mongoose.connect('mongodb://localhost:27017/placement-beacon', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));


app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;

 
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ success: false, message: 'User already exists' });
  }

  const newUser = new User({
    username,
    email,
    password,
  });

 
  await newUser.save()
    .then(() => res.status(200).json({ success: true, message: 'Registration successful' }))
    .catch((err) => res.status(500).json({ success: false, message: 'Failed to register user' }));
});


app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "User not found" });
    }
  
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }
    
   
    res.status(200).json({
      success: true,
      message: "Login successful",
      username: user.username, 
      email: user.email,
    });
  } catch (err) {
    console.error("Error in login route:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});









app.get('/api/students', async (req, res) => {
  const { page = 1, query = '' } = req.query; 
  const limit = 10; 
  const skip = (page - 1) * limit; 

  try {
 
    const searchQuery = query ? {
      $or: [
        { name: { $regex: query, $options: 'i' } }, 
        { company: { $regex: query, $options: 'i' } }, 
        { jobRole: { $regex: query, $options: 'i' } }, 
        { package: { $regex: query, $options: 'i' } }, 
      ]
    } : {};

   
    const students = await Student.find(searchQuery)
      .skip(skip)
      .limit(limit); 

    
    const totalStudents = await Student.countDocuments(searchQuery);

    const totalPages = Math.ceil(totalStudents / limit); 

    res.json({
      students,
      totalPages,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching students' });
  }
});


//edit
app.get('/api/students/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).send('Student not found');
    }
    res.json(student);
  } catch (error) {
    res.status(500).send('Error fetching student');
  }
});

// Update student data (PUT)
app.put('/api/students/:id', async (req, res) => {
  const { id } = req.params;
  const { name, company, jobRole, package } = req.body;

  try {
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).send('Student not found');
    }

    // Update the student's details
    student.name = name;
    student.company = company;
    student.jobRole = jobRole;
    student.package = package;

    await student.save(); 
    res.status(200).send('Student updated successfully');
  } catch (error) {
    res.status(500).send('Error updating student');
  }
});

//delete
// Assuming you're using Express
app.delete('/api/students/:id', async (req, res) => {
  const { id } = req.params; 
  try {
    const student = await Student.findByIdAndDelete(id); 
    if (!student) {
      return res.status(404).json({ message: 'Student not found' }); 
    }
    res.status(200).json({ message: 'Student deleted successfully' }); 
  } catch (error) {
    res.status(500).json({ message: 'Error deleting student' }); 
  }
});





//highpac
// API to fetch all achievements
app.get('/api/achievements', async (req, res) => {
  try {
    const achievements = await Achievement.find();
    res.status(200).json(achievements);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving achievements' });
  }
});

// Endpoint to add a new achievement
app.post('/api/achievements', async (req, res) => {
  const { name, description, year } = req.body;

  const newAchievement = new Achievement({
    name,
    description,
    year,
  });

  try {
    await newAchievement.save();
    res.status(200).json({ message: 'Achievement added successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error adding achievement' });
  }
});


//newcomponent
const companies = [
  {
    name: "Google",
    logo: "https://path/to/google-logo.png",
    photo: "https://path/to/google-photo.jpg",
    profile: "Google is a multinational technology company known for its search engine, advertising services, cloud computing, and more.",
    aptitudeQuestions: [
      "What is 7 + 3?",
      "If a car travels 60 km in 1 hour, how much distance will it travel in 4 hours?"
    ],
    technicalQuestions: [
      "What is the difference between a Stack and a Queue?",
      "Explain the concept of Polymorphism in OOP."
    ],
    faqs: [
      "How to prepare for Google's coding interviews?",
      "What is the interview process like at Google?"
    ],
    preparationTips: [
      "Focus on Data Structures and Algorithms.",
      "Practice coding problems on platforms like LeetCode and HackerRank."
    ],
    jobRoleRequirements: {
      softwareEngineer: [
        "Bachelor's degree in Computer Science or equivalent.",
        "Strong problem-solving skills."
      ],
      productManager: [
        "Experience in product management.",
        "Excellent communication skills."
      ]
    },
    downloadLinks: {
      aptitude: "https://path/to/aptitude-material.pdf",
      technical: "https://path/to/technical-material.pdf"
    }
  },
  {
    name: "Microso",
    logo: "https://path/to/google-logo.png",
    photo: "https://path/to/google-photo.jpg",
    profile: "Google is a multinational technology company known for its search engine, advertising services, cloud computing, and more.",
    aptitudeQuestions: [
      "What is 7 + 3?",
      "If a car travels 60 km in 1 hour, how much distance will it travel in 4 hours?"
    ],
    technicalQuestions: [
      "What is the difference between a Stack and a Queue?",
      "Explain the concept of Polymorphism in OOP."
    ],
    faqs: [
      "How to prepare for Google's coding interviews?",
      "What is the interview process like at Google?"
    ],
    preparationTips: [
      "Focus on Data Structures and Algorithms.",
      "Practice coding problems on platforms like LeetCode and HackerRank."
    ],
    jobRoleRequirements: {
      softwareEngineer: [
        "Bachelor's degree in Computer Science or equivalent.",
        "Strong problem-solving skills."
      ],
      productManager: [
        "Experience in product management.",
        "Excellent communication skills."
      ]
    },
    downloadLinks: {
      aptitude: "https://path/to/aptitude-material.pdf",
      technical: "https://path/to/technical-material.pdf"
    }
  },
  // Add more companies here
];

app.get("/companies", (req, res) => {
  res.json(companies.map(company => company.name));  // Return only the company names
});

app.get("/company/:name", (req, res) => {
  const companyName = req.params.name;
  const company = companies.find(c => c.name.toLowerCase() === companyName.toLowerCase());

  if (company) {
    res.json(company);
  } else {
    res.status(404).json({ error: "Company not found" });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
