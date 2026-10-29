Placement Beacon 🎓
Placement Beacon is a web application designed to help students explore placement outcomes, review company and role information, prepare for recruitment, and manage placement-related details in one place.
Features
- User accounts: registration and login.
- Placement records: browse student placement details, including company, job role, and package.
- Search and pagination: search placement records and view results page by page.
- Placement insights: view placement-related information and achievement highlights.
- Preparation resources: company preparation content and interview-practice sections.
- Resume tools: resume and template-related pages for students preparing for applications.
- Student record management: retrieve, edit, and delete placement records through the backend API.
Tech Stack
Frontend
- React
- React Router
- Axios
- jsPDF
- React Confetti
Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- CORS
Project Structure
Placement-Beacon-main/
└── React-master/
    ├── backend/
    │   ├── models/
    │   ├── server.js
    │   └── package.json
    ├── frontend/
    │   └── placement/
    │       ├── public/
    │       ├── src/
    │       └── package.json
    └── package.json
Prerequisites
Install the following before running the application:
- Node.js and npm
- MongoDB running locally, or a MongoDB connection string you configure in the backend
Getting Started
1. Clone or extract the repository
Open a terminal in the project directory.
2. Start the backend
cd React-master/backend
npm install
npm start
The backend code currently listens on http://localhost:5000. The backend package.json does not currently define a start script, so you can start it directly with:
node server.js
For development with automatic restarts, run:
npx nodemon server.js
The server connects to the local MongoDB database placement-beacon at mongodb://localhost:27017/placement-beacon.
3. Start the frontend
Open a second terminal:
cd React-master/frontend/placement
npm install
npm start
Create React App normally opens the frontend at http://localhost:3000. The Axios configuration in src/utils/api.js points to http://localhost:5000 for backend requests.
Main API Endpoints
Method	Endpoint	Purpose
POST	/api/register	Register a user
POST	/api/login	Authenticate a user
GET	/api/students?page=1&query=	Get placement records with search and pagination
GET	/api/students/:id	Get one placement record
PUT	/api/students/:id	Update a placement record
DELETE	/api/students/:id	Delete a placement record
GET	/api/achievements	Get achievements
POST	/api/achievements	Add an achievement
GET	/companies	Get company names from the server's sample data
GET	/company/:name	Get details for a company in the sample data


Configuration Notes
- The frontend API base URL is configured in frontend/placement/src/utils/api.js.
- The MongoDB connection string and backend port are currently defined in backend/server.js. For deployment, move these values into environment variables and configure them for your hosting provider.
- Do not commit database credentials, email credentials, or other secrets to source control.
Security Notes
The user model hashes passwords with bcryptjs before saving them. Before deploying publicly, review the authentication flow, add proper session or token-based authentication, validate request data, handle errors consistently, and protect endpoints that modify records. Use environment variables for configuration and secrets.
Future Improvements
- Add role-based access control for administrative actions.
- Add automated tests and API documentation.
- Improve input validation and centralized error handling.
- Configure production deployment and environment-specific settings.
Author
Developed as a student placement-support project.
