# Analytical Assignment Report
## Multi-page Personal Portfolio Website — Md. Al-Amin

### 1. Introduction
This assignment presents an original, responsive, multi-page personal portfolio website for Md. Al-Amin, a final-semester B.Sc. student in the Department of Computer Science and Engineering at Daffodil International University. The website communicates his academic background, technical skills, selected projects, interests, and contact information through a consistent visual identity.

### 2. Objectives
- Develop a multi-page portfolio using HTML, CSS, and JavaScript.
- Apply a distinctive, colourful, professional visual design rather than a copied template.
- Organize personal information into clear, navigable pages.
- Demonstrate responsive layouts for mobile and desktop screens.
- Demonstrate an asynchronous JSON request using AJAX with the Fetch API.
- Provide a simple client-side contact interaction.

### 3. Technologies Used
| Technology | Role in the website |
|---|---|
| HTML5 | Semantic page structure, navigation, sections, images, and forms |
| CSS3 | Layout, responsive design, gradients, cards, typography, and animation |
| JavaScript | Mobile navigation, dynamic year, form validation, and page interactions |
| Fetch API (AJAX) | Asynchronously requests project information from a JSON file |
| JSON | Stores structured project metadata |
| GitHub Pages | Static website hosting and deployment |

### 4. Website Structure
The website contains six HTML pages:
1. **Home:** Introductory hero section, profile image, skills preview, project highlights, and call to action.
2. **About:** Personal introduction, motivation, and interests.
3. **Education:** B.Sc. programme, university, department, and current semester.
4. **Skills:** Programming languages, web technologies, and SOLID principles.
5. **Projects:** The Hospital Management and AR–VR Universe Exploration projects.
6. **Contact:** Email, GitHub profile, and a client-side email preparation form.

Shared resources are stored in the `assets` directory:
- `assets/css/style.css` — common visual styling
- `assets/js/main.js` — interactive functionality
- `assets/images/` — profile photograph and favicon
- `assets/data/projects.json` — project records requested by AJAX

### 5. Design Analysis
The design uses a light neutral background with navy typography and vivid purple, cyan, and coral accents. Gradient surfaces, rounded project cards, a large profile photograph, decorative CSS illustrations, and consistent spacing create a contemporary technology portfolio aesthetic. Shared navigation, footer, typography, and colour tokens keep the pages visually consistent.

### 6. Functional Implementation
- The navigation links connect all six HTML pages.
- CSS media queries adapt the navigation, cards, columns, and typography to smaller screens.
- JavaScript opens and closes the mobile navigation menu.
- The footer year is generated dynamically.
- The Projects page uses `fetch()` to asynchronously request `assets/data/projects.json`, demonstrating AJAX-style communication with a local data resource.
- The Contact form validates required fields and prepares an email using a `mailto:` URL. It does not claim to store or send messages through a backend.

### 7. Testing Plan
After deployment, the following tests should be performed:
1. Open the home page and navigate to each of the five other pages.
2. Confirm that the profile photograph and favicon load.
3. Test the mobile menu on a narrow screen.
4. Open the Projects page and confirm that the AJAX status reports two project records.
5. Submit the contact form with missing values and verify browser validation.
6. Submit valid sample values and verify that an email draft opens.
7. Check that text, cards, and navigation fit mobile and desktop screens.

### 8. Limitations
The contact form uses the visitor's email application and has no server-side storage. No CGPA, graduation year, previous education, achievements, work experience, or skill proficiency ratings were supplied; these details have not been invented. Project summaries are limited to the descriptions provided by the student.

### 9. Future Improvements
- Add verified academic results, previous education, and achievements.
- Include screenshots, live demos, and repository links for each project.
- Add a downloadable CV.
- Integrate a secure backend or form service for storing contact messages.
- Add project-specific technical documentation and testing details.

### 10. Conclusion
The portfolio demonstrates how HTML5, CSS3, JavaScript, responsive web design, and the Fetch API can be combined to build an original multi-page personal website. It presents the student's supplied information in a consistent professional design and provides a foundation that can be extended as new work and achievements are added.
