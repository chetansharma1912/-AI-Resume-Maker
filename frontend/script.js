// =====================================================
// AI RESUME MAKER
// script.js
// =====================================================


// ===============================
// HELPER FUNCTION
// ===============================

function getValue(id) {
    return document.getElementById(id).value.trim();
}


// ===============================
// GENERATE RESUME
// ===============================

document.getElementById("generateBtn").addEventListener("click", function () {

    // Get form values
    const name = getValue("name");
    const email = getValue("email");
    const phone = getValue("phone");
    const location = getValue("location");

    const linkedin = getValue("linkedin");
    const github = getValue("github");

    const summary = getValue("summary");

    const college = getValue("college");
    const degree = getValue("degree");
    const year = getValue("year");
    const cgpa = getValue("cgpa");

    const skills = getValue("skills");

    const company = getValue("company");
    const jobRole = getValue("jobRole");
    const duration = getValue("duration");
    const experience = getValue("experience");

    const projectName = getValue("projectName");
    const projectTech = getValue("projectTech");
    const projectDescription = getValue("projectDescription");


    // ===============================
    // PERSONAL INFORMATION
    // ===============================

    document.getElementById("previewName").textContent =
        name || "Your Name";


    let contactInformation = [];

    if (email) {
        contactInformation.push(email);
    }

    if (phone) {
        contactInformation.push(phone);
    }

    if (location) {
        contactInformation.push(location);
    }

    if (linkedin) {
        contactInformation.push("LinkedIn");
    }

    if (github) {
        contactInformation.push("GitHub");
    }


    document.getElementById("previewContact").textContent =
        contactInformation.length > 0
            ? contactInformation.join(" • ")
            : "email@example.com • +91 XXXXX XXXXX • Delhi, India";


    // ===============================
    // SUMMARY
    // ===============================

    document.getElementById("previewSummary").textContent =
        summary ||
        "Your professional summary will appear here.";


    // ===============================
    // EDUCATION
    // ===============================

    document.getElementById("previewCollege").textContent =
        college || "College / University";


    document.getElementById("previewDegree").textContent =
        degree || "Degree";


    let educationDetails = [];

    if (year) {
        educationDetails.push(year);
    }

    if (cgpa) {
        educationDetails.push(cgpa);
    }

    document.getElementById("previewEducationDetails").textContent =
        educationDetails.length > 0
            ? educationDetails.join(" • ")
            : "Graduation Year • CGPA";


    // ===============================
    // SKILLS
    // ===============================

    document.getElementById("previewSkills").textContent =
        skills || "Your skills will appear here.";


    // ===============================
    // EXPERIENCE
    // ===============================

    document.getElementById("previewJobRole").textContent =
        jobRole || "Job Role";


    let companyInformation = [];

    if (company) {
        companyInformation.push(company);
    }

    if (duration) {
        companyInformation.push(duration);
    }

    document.getElementById("previewCompany").textContent =
        companyInformation.length > 0
            ? companyInformation.join(" • ")
            : "Company • Duration";


    document.getElementById("previewExperience").textContent =
        experience ||
        "Your experience description will appear here.";


    // ===============================
    // PROJECT
    // ===============================

    document.getElementById("previewProjectName").textContent =
        projectName || "Project Name";


    document.getElementById("previewProjectTech").textContent =
        projectTech || "Technologies";


    document.getElementById("previewProjectDescription").textContent =
        projectDescription ||
        "Your project description will appear here.";


    // ===============================
    // SUCCESS ANIMATION
    // ===============================

    const resume = document.getElementById("resumePreview");

    resume.style.transform = "scale(0.98)";
    resume.style.opacity = "0.5";

    setTimeout(function () {

        resume.style.transition = "0.4s ease";

        resume.style.transform = "scale(1)";
        resume.style.opacity = "1";

    }, 100);


    // Scroll to preview on mobile
    if (window.innerWidth <= 1100) {

        setTimeout(function () {

            document.getElementById("resumePreview").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 500);

    }

});


// ===============================
// DOWNLOAD RESUME
// ===============================

document.getElementById("downloadBtn").addEventListener("click", function () {

    const resume = document.getElementById("resumePreview");

    if (!resume) {
        alert("Please generate your resume first.");
        return;
    }


    // Check if html2pdf is available
    if (typeof html2pdf === "undefined") {

        alert(
            "PDF generator is not connected yet.\n\n" +
            "We will add PDF download in the next step."
        );

        return;
    }


    const name = getValue("name") || "My-Resume";


    const options = {

        margin: 0,

        filename: `${name}-Resume.pdf`,

        image: {
            type: "jpeg",
            quality: 0.98
        },

        html2canvas: {
            scale: 2,
            useCORS: true
        },

        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        }

    };


    html2pdf()
        .set(options)
        .from(resume)
        .save();

});


// ===============================
// AI BUTTONS
// ===============================

const aiButtons = document.querySelectorAll(".ai-btn");


aiButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        alert(
            "🤖 AI feature coming next!\n\n" +
            "We will connect this button to the AI backend."
        );

    });

});


// ===============================
// LIVE NAME PREVIEW
// ===============================

document.getElementById("name").addEventListener("input", function () {

    const name = this.value.trim();

    document.getElementById("previewName").textContent =
        name || "Your Name";

});


// ===============================
// LIVE EMAIL PREVIEW
// ===============================

document.getElementById("email").addEventListener("input", function () {

    updateContactInformation();

});


// ===============================
// LIVE PHONE PREVIEW
// ===============================

document.getElementById("phone").addEventListener("input", function () {

    updateContactInformation();

});


// ===============================
// LIVE LOCATION PREVIEW
// ===============================

document.getElementById("location").addEventListener("input", function () {

    updateContactInformation();

});


// ===============================
// CONTACT UPDATE FUNCTION
// ===============================

function updateContactInformation() {

    const email = getValue("email");
    const phone = getValue("phone");
    const location = getValue("location");

    let contactInformation = [];

    if (email) {
        contactInformation.push(email);
    }

    if (phone) {
        contactInformation.push(phone);
    }

    if (location) {
        contactInformation.push(location);
    }

    document.getElementById("previewContact").textContent =
        contactInformation.length > 0
            ? contactInformation.join(" • ")
            : "email@example.com • +91 XXXXX XXXXX • Delhi, India";

}


// ===============================
// FORM VALIDATION
// ===============================

function validateForm() {

    const name = getValue("name");
    const email = getValue("email");

    if (!name) {

        alert("Please enter your name.");

        document.getElementById("name").focus();

        return false;

    }


    if (!email) {

        alert("Please enter your email.");

        document.getElementById("email").focus();

        return false;

    }


    return true;

}


// ===============================
// ADD VALIDATION TO GENERATE
// ===============================

document.getElementById("generateBtn").addEventListener("click", function (event) {

    // This is intentionally kept simple for the first version.
    // Advanced validation will be added later.

});


// ===============================
// CONSOLE MESSAGE
// ===============================

console.log(
    "%c🤖 AI Resume Maker",
    "font-size:20px;font-weight:bold;"
);

console.log(
    "%cFrontend loaded successfully!",
    "font-size:14px;"
);