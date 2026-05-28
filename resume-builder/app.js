// ==========================
// PROFILE IMAGE
// ==========================

const imageInput =
  document.getElementById(
    "imageInput"
  );

const previewImage =
  document.getElementById(
    "previewImage"
  );

imageInput.addEventListener(
  "change",
  () => {

    const file =
      imageInput.files[0];

    if (file) {

      const reader =
        new FileReader();

      reader.onload =
        function(e) {

          previewImage.src =
            e.target.result;

        };

      reader.readAsDataURL(
        file
      );

    }

  }
);

// ==========================
// LIVE PREVIEW
// ==========================

const nameInput =
  document.getElementById(
    "nameInput"
  );

const roleInput =
  document.getElementById(
    "roleInput"
  );

const aboutInput =
  document.getElementById(
    "aboutInput"
  );

const previewName =
  document.getElementById(
    "previewName"
  );

const previewRole =
  document.getElementById(
    "previewRole"
  );

const previewAbout =
  document.getElementById(
    "previewAbout"
  );

// NAME

nameInput.addEventListener(
  "input",
  () => {

    previewName.innerText =
      nameInput.value;

    saveData();

  }
);

// ROLE

roleInput.addEventListener(
  "input",
  () => {

    previewRole.innerText =
      roleInput.value;

    saveData();

  }
);

// ABOUT

aboutInput.addEventListener(
  "input",
  () => {

    previewAbout.innerText =
      aboutInput.value;

    saveData();

  }
);

// ==========================
// SAVE DATA
// ==========================

function saveData() {

  localStorage.setItem(
    "portfolioName",
    nameInput.value
  );

  localStorage.setItem(
    "portfolioRole",
    roleInput.value
  );

  localStorage.setItem(
    "portfolioAbout",
    aboutInput.value
  );

}

// ==========================
// LOAD DATA
// ==========================

function loadData() {

  const savedName =
    localStorage.getItem(
      "portfolioName"
    );

  const savedRole =
    localStorage.getItem(
      "portfolioRole"
    );

  const savedAbout =
    localStorage.getItem(
      "portfolioAbout"
    );

  // NAME

  if (savedName) {

    nameInput.value =
      savedName;

    previewName.innerText =
      savedName;

  }

  // ROLE

  if (savedRole) {

    roleInput.value =
      savedRole;

    previewRole.innerText =
      savedRole;

  }

  // ABOUT

  if (savedAbout) {

    aboutInput.value =
      savedAbout;

    previewAbout.innerText =
      savedAbout;

  }

}

// RUN

loadData();
// ==========================
// SKILLS
// ==========================

const skillInput =
  document.getElementById(
    "skillInput"
  );

const addSkillBtn =
  document.getElementById(
    "addSkillBtn"
  );

const skillsPreview =
  document.getElementById(
    "skillsPreview"
  );

let skills = [];

// ADD SKILL

addSkillBtn.addEventListener(
  "click",
  () => {

    const skill =
      skillInput.value.trim();

    if (skill === "") return;

    skills.push(skill);

    renderSkills();

    saveSkills();

    skillInput.value = "";

  }
);

// RENDER

function renderSkills() {

  skillsPreview.innerHTML = "";

  skills.forEach((skill) => {

    const skillCard =
      document.createElement("div");

    skillCard.className =
      "px-5 py-3 rounded-2xl bg-purple-600/20 border border-purple-500 text-purple-300";

    skillCard.innerText =
      skill;

    skillsPreview.appendChild(
      skillCard
    );

  });

}

// SAVE

function saveSkills() {

  localStorage.setItem(
    "portfolioSkills",
    JSON.stringify(skills)
  );

}

// LOAD

function loadSkills() {

  const savedSkills =
    localStorage.getItem(
      "portfolioSkills"
    );

  if (savedSkills) {

    skills =
      JSON.parse(savedSkills);

    renderSkills();

  }

}

loadSkills();
// ==========================
// PROJECTS
// ==========================

const projectTitle =
  document.getElementById(
    "projectTitle"
  );

const projectDesc =
  document.getElementById(
    "projectDesc"
  );

const addProjectBtn =
  document.getElementById(
    "addProjectBtn"
  );

const projectsPreview =
  document.getElementById(
    "projectsPreview"
  );

let projects = [];

// ADD PROJECT

addProjectBtn.addEventListener(
  "click",
  () => {

    const title =
      projectTitle.value.trim();

    const desc =
      projectDesc.value.trim();

    if (
      title === "" ||
      desc === ""
    ) return;

    projects.push({
      title,
      desc
    });

    renderProjects();

    saveProjects();

    projectTitle.value = "";
    projectDesc.value = "";

  }
);

// RENDER

function renderProjects() {

  projectsPreview.innerHTML = "";

  projects.forEach((project) => {

    const card =
      document.createElement("div");

    card.className =
      "glass-card p-6 rounded-3xl border border-white/10";

    card.innerHTML = `

      <h3 class="text-2xl font-bold mb-3">
        ${project.title}
      </h3>

      <p class="text-gray-300 leading-7">
        ${project.desc}
      </p>

    `;

    projectsPreview.appendChild(
      card
    );

  });

}

// SAVE

function saveProjects() {

  localStorage.setItem(
    "portfolioProjects",
    JSON.stringify(projects)
  );

}

// LOAD

function loadProjects() {

  const savedProjects =
    localStorage.getItem(
      "portfolioProjects"
    );

  if (savedProjects) {

    projects =
      JSON.parse(savedProjects);

    renderProjects();

  }

}

loadProjects();
// ==========================
// EXPERIENCE
// ==========================

const expRole =
  document.getElementById(
    "expRole"
  );

const expCompany =
  document.getElementById(
    "expCompany"
  );

const expDuration =
  document.getElementById(
    "expDuration"
  );

const addExpBtn =
  document.getElementById(
    "addExpBtn"
  );

const experiencePreview =
  document.getElementById(
    "experiencePreview"
  );

let experiences = [];

// ADD EXPERIENCE

addExpBtn.addEventListener(
  "click",
  () => {

    const role =
      expRole.value.trim();

    const company =
      expCompany.value.trim();

    const duration =
      expDuration.value.trim();

    if (
      role === "" ||
      company === "" ||
      duration === ""
    ) return;

    experiences.push({
      role,
      company,
      duration
    });

    renderExperience();

    saveExperience();

    expRole.value = "";
    expCompany.value = "";
    expDuration.value = "";

  }
);

// RENDER

function renderExperience() {

  experiencePreview.innerHTML = "";

  experiences.forEach((exp) => {

    const card =
      document.createElement("div");

    card.className =
      "glass-card p-6 rounded-3xl border border-white/10";

    card.innerHTML = `

      <h3 class="text-2xl font-bold">
        ${exp.role}
      </h3>

      <p class="text-purple-400 mt-2">
        ${exp.company}
      </p>

      <p class="text-gray-400 mt-2">
        ${exp.duration}
      </p>

    `;

    experiencePreview.appendChild(
      card
    );

  });

}

// SAVE

function saveExperience() {

  localStorage.setItem(
    "portfolioExperience",
    JSON.stringify(experiences)
  );

}

// LOAD

function loadExperience() {

  const savedExperience =
    localStorage.getItem(
      "portfolioExperience"
    );

  if (savedExperience) {

    experiences =
      JSON.parse(savedExperience);

    renderExperience();

  }

}

loadExperience();
// ==========================
// EDUCATION
// ==========================

const eduDegree =
  document.getElementById(
    "eduDegree"
  );

const eduCollege =
  document.getElementById(
    "eduCollege"
  );

const eduYear =
  document.getElementById(
    "eduYear"
  );

const addEduBtn =
  document.getElementById(
    "addEduBtn"
  );

const educationPreview =
  document.getElementById(
    "educationPreview"
  );

let educations = [];

// ADD EDUCATION

addEduBtn.addEventListener(
  "click",
  () => {

    const degree =
      eduDegree.value.trim();

    const college =
      eduCollege.value.trim();

    const year =
      eduYear.value.trim();

    if (
      degree === "" ||
      college === "" ||
      year === ""
    ) return;

    educations.push({
      degree,
      college,
      year
    });

    renderEducation();

    saveEducation();

    eduDegree.value = "";
    eduCollege.value = "";
    eduYear.value = "";

  }
);

// RENDER

function renderEducation() {

  educationPreview.innerHTML = "";

  educations.forEach((edu) => {

    const card =
      document.createElement("div");

    card.className =
      "glass-card p-6 rounded-3xl border border-white/10";

    card.innerHTML = `

      <h3 class="text-2xl font-bold">
        ${edu.degree}
      </h3>

      <p class="text-purple-400 mt-2">
        ${edu.college}
      </p>

      <p class="text-gray-400 mt-2">
        ${edu.year}
      </p>

    `;

    educationPreview.appendChild(
      card
    );

  });

}

// SAVE

function saveEducation() {

  localStorage.setItem(
    "portfolioEducation",
    JSON.stringify(educations)
  );

}

// LOAD

function loadEducation() {

  const savedEducation =
    localStorage.getItem(
      "portfolioEducation"
    );

  if (savedEducation) {

    educations =
      JSON.parse(savedEducation);

    renderEducation();

  }

}

loadEducation();
// ==========================
// CONTACT
// ==========================

const contactEmail =
  document.getElementById(
    "contactEmail"
  );

const contactPhone =
  document.getElementById(
    "contactPhone"
  );

const contactGithub =
  document.getElementById(
    "contactGithub"
  );

const contactLinkedin =
  document.getElementById(
    "contactLinkedin"
  );

const saveContactBtn =
  document.getElementById(
    "saveContactBtn"
  );

// PREVIEW

const previewEmail =
  document.getElementById(
    "previewEmail"
  );

const previewPhone =
  document.getElementById(
    "previewPhone"
  );

const previewGithub =
  document.getElementById(
    "previewGithub"
  );

const previewLinkedin =
  document.getElementById(
    "previewLinkedin"
  );

// SAVE CONTACT

saveContactBtn.addEventListener(
  "click",
  () => {

    const contactData = {

      email:
        contactEmail.value,

      phone:
        contactPhone.value,

      github:
        contactGithub.value,

      linkedin:
        contactLinkedin.value

    };

    localStorage.setItem(
      "portfolioContact",
      JSON.stringify(contactData)
    );

    loadContact();

  }
);

// LOAD CONTACT

function loadContact() {

  const savedContact =
    JSON.parse(
      localStorage.getItem(
        "portfolioContact"
      )
    );

  if (savedContact) {

    previewEmail.innerText =
      `📧 ${savedContact.email}`;

    previewPhone.innerText =
      `📱 ${savedContact.phone}`;

    previewGithub.innerText =
      `💻 ${savedContact.github}`;

    previewLinkedin.innerText =
      `🔗 ${savedContact.linkedin}`;

  }

}

loadContact();
// ==========================
// DOWNLOAD PDF
// ==========================

const downloadBtn =
  document.getElementById(
    "downloadBtn"
  );

downloadBtn.addEventListener(
  "click",
  () => {

    const element =
      document.getElementById(
        "portfolioPreview"
      );

    const options = {

      margin: 0.5,

      filename:
        "portfolio.pdf",

      image: {
        type: "jpeg",
        quality: 1
      },

      html2canvas: {
        scale: 2
      },

      jsPDF: {
        unit: "in",
        format: "a4",
        orientation: "portrait"
      }

    };

    html2pdf()
      .set(options)
      .from(element)
      .save();

  }
);