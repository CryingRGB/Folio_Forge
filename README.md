# Folio Forge

**Folio Forge** is a lightweight, zero-dependency web application for creating student resumes and connecting students with recruiters. Built using pure **HTML5**, **CSS3**, and minimal **Vanilla JavaScript**, it runs directly in any web browser without needing Node.js, backend servers, or external libraries.

---

## What Does This Project Do?

Folio Forge provides **two separate, role-based workspaces** from a single Login / Sign Up screen:

### 1. Student Workspace (Royal Blue Theme)
* **Live Resume Builder (`me.html`)**: Fill in your contact details, summary, skills, projects, experience, and education with an instant side-by-side preview.
* **Smart Empty-Section Hiding**: Any field or section left blank (such as *Experience* or a second *Project*) is automatically hidden from the resume preview and final PDF—no awkward *"No experience added"* placeholders.
* **Clean Print & PDF Export (`profile.html?id=me`)**: One-click **Print / Save Resume as PDF** uses custom `@media print` and `@page` rules to hide navigation bars, buttons, and browser timestamp/URL headers and footers.
* **Opportunities Board (`jobs.html`)**: Filter internships, jobs, competitions, hackathons, and fellowships by category and mark opportunities you have applied to.

### 2. Recruiter Workspace (Deep Teal Theme)
* **Student Resume Directory (`discover.html`)**: Browse student profiles, search in real time by name, college, or skill (e.g., *Figma*, *Python*, *React*), and filter by domain (`Design`, `Web`, `AI`, `Mobile`).
* **Full Resume Inspection (`profile.html`)**: Open any student's complete resume and print or save it as a PDF.
* **Candidate Shortlisting (`shortlist.html`)**: Shortlist promising students with one click and contact them directly via email from your shortlist page.
* **Post Opportunities (`jobs.html`)**: Publish new internships or job openings for students.

---

## Project Structure

```text
folio-forge-simple/
├── index.html       # Role-based Login & Sign Up page (with Quick Demo links)
├── me.html          # Student Resume Builder with live preview
├── profile.html     # Clean, print-ready resume view (Student & Recruiter)
├── discover.html    # Recruiter directory to search & filter student resumes
├── shortlist.html   # Recruiter's saved/shortlisted candidates list
├── jobs.html        # Filterable opportunities board & job posting form
├── style.css        # Responsive styling, pure-CSS tabs/filters, & print rules
└── app.js           # Minimal JS for localStorage persistence & live form sync
```

---

## How to Run This on Your Laptop

Because this project uses standard HTML, CSS, and browser `localStorage`, **no installation, database, or internet connection is required**.

### Method 1: Open Directly in Your Browser (Easiest)
1. **Extract the ZIP file** (`folio-forge-simple.zip`) to a folder on your laptop (for example, on your Desktop).
2. Open the extracted folder.
3. **Double-click `index.html`** to open it in Chrome, Edge, Firefox, or Safari.
4. Click **Enter as Student** or **Enter as Recruiter** (or create an account) to start using the app.

### Method 2: Run with VS Code Live Server (Recommended for Editing)
1. Open **Visual Studio Code**.
2. Go to **File > Open Folder...** and select the extracted `folio-forge-simple` folder.
3. Install the **Live Server** extension (by Ritwick Dey) if you don't already have it.
4. Right-click `index.html` and select **Open with Live Server**.

---

## Tips for Printing a Clean PDF Resume

1. Open your resume preview (`Preview & Print Resume` or click **Print / Save Resume as PDF**).
2. In your browser's Print dialog, set **Destination** to **Save as PDF**.
3. If your browser still displays a date/time or URL at the very top or bottom edge of the page, click **More settings** and uncheck **Headers and footers**.

---

## How Data Is Stored

* All account sessions, student resume edits, shortlisted candidates, and custom job posts are saved locally in your browser's **`localStorage`** (under the key `ff_min_state`).
* Clearing your browser's site data or clicking **Reset Form** in the Student Resume Builder will reset your saved entries.