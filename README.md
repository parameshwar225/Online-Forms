# Online Forms (Google Forms Clone) — Frontend 
## Project Concept

This project is an Online Forms web application inspired by Google Forms.  
It allows users to create customized surveys and data collection forms, share them with others via a unique link, and collect responses interactively.

---

## Features Implemented (Frontend Phase)

- **Clean and modular HTML layout:**  
  Separate sections for form creation and form filling  
  Accessible design for all users

- **Responsive and modern CSS styling:**  
  Mobile-friendly layouts  
  Clear buttons and input fields  
  User-friendly navigation elements

- **Interactive features using JavaScript:**  
  - Dynamic form builder: Create questions of different types (short answer, paragraph, multiple choice)
  - ‘Required’ toggle for mandatory questions
  - Add and remove questions/options in real time
  - Generates a unique, sharable link for each form
  - Copy-to-clipboard functionality for easy sharing of form links
  - Displays the created form through the dynamic link for data input
  - Validates required fields before submission
  - Saves form data and responses in browser LocalStorage

- **Basic navigation and UI:**  
  - Persistent 'Create New Form' button for quick starts
  - ‘Go to Fill Form’ button directs users to the live form with the correct link

---

## How to Use

1. Open `index.html` to create a new form.
2. Add your questions and configure as needed.
3. Click "Save Form" to get a shareable link.
4. Click "Go to Fill Form" or share the link with respondents.
5. Respondents open `fill-form.html?formID=...` to fill in the form.
6. All data is stored locally in the browser.

---

## Future Improvements for Backend Integration

- Add Node.js server and MySQL database for secure, persistent data storage.
- Implement user authentication for form management.
- Develop analytics and export features (charts, CSV, etc.).
- Rebuild frontend UI using React.js for scalability and advanced user experience.

---

## Repository Link

(https://github.com/parameshwar225/Online-Forms)

