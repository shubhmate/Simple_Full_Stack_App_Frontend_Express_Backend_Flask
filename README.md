# Simple Full Stack App
This repository contains a simple full stack application with a Flask backend and an Express frontend. The backend provides RESTful APIs, while the frontend serves static files and interacts with the backend.    
## Project Structure
- `flask-backend/`: Contains the Flask backend application.
- `express-frontend/`: Contains the Express frontend application.
## Getting Started
### Prerequisites
- Node.js and npm for the Express frontend
- Python and pip for the Flask backend
### Installation
1. Clone the repository:
```bash
git clone <repository-url>
```
2. Navigate to the project directory:
```bash
cd Simple_Full_Stack_App_Frontend_Express_Backend_Flask
```
3. Install dependencies for both the backend and frontend:
```bash
cd flask-backend
pip install -r requirements.txt
cd ../express-frontend
npm install
```
### Running the Application
1. Start the Flask backend:
```bash
cd flask-backend
python app.py
```
2. Start the Express frontend:
```bash
cd ../express-frontend
npm start
```
3. Open your browser and navigate to `http://localhost:3000` to see the application in action.
## Conclusion
This simple full stack application demonstrates how to set up a Flask backend and an Express frontend. You can further expand this application by adding more features, such as user authentication, database integration, and more complex API endpoints.
