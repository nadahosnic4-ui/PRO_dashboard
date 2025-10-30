// // let projectsData = [];
// // async function loadProjects() {
// //     const res = await fetch('data.json');
// //     projectsData = await res.json();
// //     displaySchoolCards();
// // }

// // function login() {
// //     const username = document.getElementById('username').value;
// //     const password = document.getElementById('password').value;

// //     if (username === 'admin' && password === '1234') {
// //         document.getElementById('loginForm').style.display = 'none';
// //         document.getElementById('adminPanel').style.display = 'block';
// //     } else {
// //         alert('Username or password incorrect!');
// //     }
// // }

// // function displaySchoolCards() {
// //     const container = document.getElementById("projectCards");
// //     if (!container) return;
// //     container.innerHTML = "";
// //     projectsData.forEach((school, idx) => {
// //         const card = document.createElement("div");
// //         card.className = "card";
// //         card.innerHTML = `<h3>${school.school}</h3>`;
// //         card.onclick = () => showClasses(idx);
// //         container.appendChild(card);
// //     });
// // }
// // function showClasses(schoolIdx) {
// //     const panel = document.getElementById("detailsPanel");
// //     panel.innerHTML = "";
// //     const school = projectsData[schoolIdx];
// //     school.classes.forEach((cls, i) => {
// //         const btn = document.createElement("button");
// //         btn.textContent = cls.className;
// //         btn.onclick = () => showClassDetails(schoolIdx, i);
// //         panel.appendChild(btn);
// //     });
// // }
// // function showClassDetails(schoolIdx, classIdx) {
// //     const panel = document.getElementById("detailsPanel");
// //     const cls = projectsData[schoolIdx].classes[classIdx];
// //     let html = `<h3>${cls.className}</h3>`;
// //     html += `<p><strong>Students:</strong> ${cls.students.join(", ")}</p>`;
// //     cls.projects.forEach(p => {
// //         html += `<h4>${p.projectName} (${p.category})</h4><p>${p.description}</p><a href="${p.github}" target="_blank">GitHub Link</a>`;
// //     });
// //     panel.innerHTML = html;
// // }
// // window.onload = loadProjects;










// let projectsData = [];
// let selectedSchoolIdx = null;
// let selectedClassIdx = null;

// // تحميل البيانات من JSON
// async function loadProjects() {
//     const res = await fetch('data.json');
//     projectsData = await res.json();
//     // عرض المدارس بعد التحميل
//     showSchools();
// }

// // تسجيل الدخول
// function login() {
//     const username = document.getElementById('username').value.trim();
//     const password = document.getElementById('password').value.trim();

//     if (username === 'admin' && password === '1234') {
//         document.getElementById('loginForm').style.display = 'none';
//         document.getElementById('adminPanel').style.display = 'block';
//         showSchools();
//     } else {
//         alert('Username or password incorrect!');
//     }
// }

// // عرض كروت المدارس
// function showSchools() {
//     selectedSchoolIdx = null;
//     selectedClassIdx = null;

//     document.getElementById('schoolsPage').style.display = 'block';
//     document.getElementById('classesPage').style.display = 'none';
//     document.getElementById('classDetailsPage').style.display = 'none';

//     const container = document.getElementById('schoolsPage');
//     container.innerHTML = '';

//     projectsData.forEach((school, idx) => {
//         const card = document.createElement('div');
//         card.className = 'card';
//         card.textContent = school.school;
//         card.onclick = () => {
//             selectedSchoolIdx = idx;
//             showClasses(idx);
//         };
//         container.appendChild(card);
//     });
// }

// // عرض الصفوف الخاصة بالمدرسة
// function showClasses(schoolIdx) {
//     selectedClassIdx = null;

//     document.getElementById('schoolsPage').style.display = 'none';
//     document.getElementById('classesPage').style.display = 'block';
//     document.getElementById('classDetailsPage').style.display = 'none';

//     const classesContainer = document.getElementById('classesContainer');
//     classesContainer.innerHTML = '';

//     const classes = projectsData[schoolIdx].classes;
//     classes.forEach((cls, idx) => {
//         const classCard = document.createElement('div');
//         classCard.className = 'card';
//         classCard.style.border = '1px solid #007bff';
//         classCard.style.backgroundColor = '#e9f0ff';
//         classCard.textContent = cls.className;
//         classCard.onclick = () => {
//             selectedClassIdx = idx;
//             showClassDetails(schoolIdx, idx);
//         };
//         classesContainer.appendChild(classCard);
//     });
// }

// // عرض تفاصيل الصف (الطلاب والمشاريع)
// function showClassDetails(schoolIdx, classIdx) {
//     document.getElementById('schoolsPage').style.display = 'none';
//     document.getElementById('classesPage').style.display = 'none';
//     document.getElementById('classDetailsPage').style.display = 'block';

//     const container = document.getElementById('classDetailsContainer');
//     container.innerHTML = '';

//     const cls = projectsData[schoolIdx].classes[classIdx];

//     cls.students.forEach(student => {
//         const studentCard = document.createElement('div');
//         studentCard.style.border = '1px solid #ddd';
//         studentCard.style.padding = '10px';
//         studentCard.style.margin = '10px 0';
//         studentCard.style.borderRadius = '6px';
//         studentCard.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';

//         let projectsHTML = '';
//         cls.projects.forEach(project => {
//             projectsHTML += `
//         <h4>${project.projectName} (${project.category})</h4>
//         <p>${project.description}</p>
//         <a href="${project.github}" target="_blank">GitHub Link</a>
//       `;
//         });

//         studentCard.innerHTML = `<strong>${student}</strong>${projectsHTML}`;
//         container.appendChild(studentCard);
//     });
// }

// // أزرار الرجوع
// function goBackToSchools() {
//     showSchools();
// }

// function goBackToClasses() {
//     if (selectedSchoolIdx !== null) {
//         showClasses(selectedSchoolIdx);
//     }
// }

// // إضافة مشروع جديد (تحديث البيانات مؤقتا فقط)
// function addProject(event) {
//     event.preventDefault();

//     const schoolName = document.getElementById('school').value.trim();
//     const className = document.getElementById('class').value.trim();
//     const projectName = document.getElementById('projectName').value.trim();
//     const category = document.getElementById('category').value;
//     const description = document.getElementById('description').value.trim();
//     const github = document.getElementById('github').value.trim();

//     if (!schoolName || !className || !projectName || !category || !description || !github) {
//         alert('Please fill in all fields!');
//         return;
//     }

//     // البحث عن المدرسة إذا موجودة أو إضافة جديدة
//     let school = projectsData.find(s => s.school.toLowerCase() === schoolName.toLowerCase());
//     if (!school) {
//         school = { school: schoolName, classes: [] };
//         projectsData.push(school);
//     }

//     // البحث عن الصف داخل المدرسة أو إضافته
//     let cls = school.classes.find(c => c.className.toLowerCase() === className.toLowerCase());
//     if (!cls) {
//         cls = { className: className, students: [], projects: [] };
//         school.classes.push(cls);
//     }

//     // إضافة المشروع
//     cls.projects.push({
//         projectName,
//         category,
//         description,
//         github
//     });

//     alert('Project added successfully!');

//     // تنظيف الفورم
//     event.target.reset();

//     // تحديث العرض (لو انت شايف المدارس او الصفوف)
//     if (selectedSchoolIdx !== null) {
//         showClasses(selectedSchoolIdx);
//     } else {
//         showSchools();
//     }
// }

// window.onload = loadProjects;




let projectsData = [];
let selectedSchoolIdx = null;
let selectedClassIdx = null;

// تحميل البيانات من JSON
async function loadProjects() {
    const res = await fetch('data.json');
    projectsData = await res.json();
    showSchools(); // عرض المدارس عند تحميل الصفحة
}

// تسجيل الدخول
function login() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === 'admin' && password === '1234') {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        showSchools();
    } else {
        alert('Username or password incorrect!');
    }
}

// عرض كروت المدارس
function showSchools() {
    selectedSchoolIdx = null;
    selectedClassIdx = null;

    // إظهار صفحة المدارس وإخفاء الصفحات الأخرى
    document.getElementById('schoolsPage').style.display = 'block';
    document.getElementById('classesPage').style.display = 'none';
    document.getElementById('classDetailsPage').style.display = 'none';

    const container = document.getElementById('schoolsPage');
    container.innerHTML = '';

    projectsData.forEach((school, idx) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.textContent = school.school;
        card.onclick = () => {
            selectedSchoolIdx = idx;
            showClasses(idx);
        };
        container.appendChild(card);
    });
}

// عرض الصفوف الخاصة بالمدرسة المحددة
function showClasses(schoolIdx) {
    selectedClassIdx = null;

    document.getElementById('schoolsPage').style.display = 'none';
    document.getElementById('classesPage').style.display = 'block';
    document.getElementById('classDetailsPage').style.display = 'none';

    const classesContainer = document.getElementById('classesContainer');
    classesContainer.innerHTML = '';

    const classes = projectsData[schoolIdx].classes;
    classes.forEach((cls, idx) => {
        const classCard = document.createElement('div');
        classCard.className = 'card';
        classCard.style.border = '1px solid #007bff';
        classCard.style.backgroundColor = '#fee9ffff';
        classCard.style.cursor = 'pointer';
        classCard.style.padding = '10px';
        classCard.style.margin = '10px 0';
        classCard.style.borderRadius = '6px';

        classCard.textContent = cls.className;
        classCard.onclick = () => {
            selectedClassIdx = idx;
            showClassDetails(schoolIdx, idx);
        };
        classesContainer.appendChild(classCard);
    });
}

// عرض تفاصيل الصف (طلاب + مشاريع)
function showClassDetails(schoolIdx, classIdx) {
    document.getElementById('schoolsPage').style.display = 'none';
    document.getElementById('classesPage').style.display = 'none';
    document.getElementById('classDetailsPage').style.display = 'block';

    const container = document.getElementById('classDetailsContainer');
    container.innerHTML = '';

    const cls = projectsData[schoolIdx].classes[classIdx];

    cls.students.forEach(student => {
        const studentCard = document.createElement('div');
        studentCard.style.border = '1px solid #ddd';
        studentCard.style.padding = '10px';
        studentCard.style.margin = '10px 0';
        studentCard.style.borderRadius = '6px';
        studentCard.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';

        let projectsHTML = '';
        cls.projects.forEach(project => {
            projectsHTML += `
                <h4>${project.projectName} (${project.category})</h4>
                <p>${project.description}</p>
                <a href="${project.github}" target="_blank">GitHub Link</a>
            `;
        });

        studentCard.innerHTML = `<strong>${student}</strong>${projectsHTML}`;
        container.appendChild(studentCard);
    });
}

// أزرار الرجوع للمدارس أو الصفوف
function goBackToSchools() {
    showSchools();
}

function goBackToClasses() {
    if (selectedSchoolIdx !== null) {
        showClasses(selectedSchoolIdx);
    }
}

// إضافة مشروع جديد (مؤقتًا - غير محفوظ في ملف JSON)
function addProject(event) {
    event.preventDefault();

    const schoolName = document.getElementById('school').value.trim();
    const className = document.getElementById('class').value.trim();
    const projectName = document.getElementById('projectName').value.trim();
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value.trim();
    const github = document.getElementById('github').value.trim();

    if (!schoolName || !className || !projectName || !category || !description || !github) {
        alert('Please fill in all fields!');
        return;
    }

    // البحث عن المدرسة أو إضافتها إذا مش موجودة
    let school = projectsData.find(s => s.school.toLowerCase() === schoolName.toLowerCase());
    if (!school) {
        school = { school: schoolName, classes: [] };
        projectsData.push(school);
    }

    // البحث عن الصف داخل المدرسة أو إضافته
    let cls = school.classes.find(c => c.className.toLowerCase() === className.toLowerCase());
    if (!cls) {
        cls = { className: className, students: [], projects: [] };
        school.classes.push(cls);
    }

    // إضافة المشروع الجديد
    cls.projects.push({
        projectName,
        category,
        description,
        github
    });

    alert('Project added successfully!');

    // تنظيف الفورم
    event.target.reset();

    // تحديث العرض حسب المكان اللي انت فيه
    if (selectedSchoolIdx !== null) {
        showClasses(selectedSchoolIdx);
    } else {
        showSchools();
    }
}

window.onload = loadProjects;

