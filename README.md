# Portfolio Website - Full Stack Project

A modern, responsive portfolio website built with React frontend and Node.js/Express backend with MongoDB database.

## Features

### Frontend (React)
- **Modern UI**: Built with Material-UI components for a professional look
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dynamic Content**: Fetches data from the backend API
- **Interactive Components**: Contact form, project showcase, skills display
- **Smooth Navigation**: React Router for seamless page transitions

### Backend (Node.js/Express)
- **RESTful API**: Clean API endpoints for projects and skills
- **MongoDB Integration**: MongoDB Atlas for data storage
- **CORS Enabled**: Allows frontend to communicate with backend
- **Admin Interface**: Easy-to-use admin panel for content management

## HOw to run 

- To start the backend, use  `npm run dev`
- Then, start the front end in a seperate terminal using `cd client && npm start`

## Pages

1. **Home**: Hero section, services overview, and about me
2. **Projects**: Showcase of projects with descriptions and links
3. **Skills**: Technical skills with proficiency levels
4. **Contact**: Contact form and contact information
5. **Admin**: Backend admin interface for managing content

## Technologies Used

### Frontend
- React 18
- Material-UI (MUI)
- React Router
- Axios for API calls

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS middleware
- Pug templating engine

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Fullstack---Assignment
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string_here
   PORT=3000
   ```

5. **Start the backend server**
   ```bash
   # From the root directory
   npm start
   # or for development
   npm run dev
   ```

6. **Start the React development server**
   ```bash
   # From the client directory
   cd client
   npm start
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3000/api
- Admin Interface: http://localhost:3000/admin

## API Endpoints

- `GET /api/projects` - Get all projects
- `GET /api/skills` - Get all skills
- `POST /api/projects` - Create a new project (admin only)
- `POST /api/skills` - Create a new skill (admin only)

## Customization

### Personal Information
Update the following files with your information:
- `client/src/components/Header.js` - Your name in the header
- `client/src/components/Home.js` - Personal details in the hero section
- `client/src/components/Contact.js` - Contact information
- `client/src/components/Footer.js` - Social links and contact info

### Styling
The project uses Material-UI theming. You can customize colors and styling in:
- `client/src/App.js` - Theme configuration
- Individual component files for specific styling

### Content Management
Use the admin interface at `/admin` to:
- Add/edit projects
- Add/edit skills
- Manage your portfolio content

## Deployment

### Backend Deployment
1. Deploy to platforms like Heroku, Railway, or Render
2. Set environment variables (MONGODB_URI, PORT)
3. Update CORS settings if needed

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy to platforms like Netlify, Vercel, or GitHub Pages
3. Update API base URL in components if needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For questions or support, please reach out through the contact form on the website or via email.


Thank you professor for the great two semesters and the immense knowledge you helped me with. 

Chait. 