const API_URL =
    "https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects";
const projectDetailsELmt =
    document.querySelector("#projectDetails");
const departmentElmt =
    document.querySelector("#department");
const startDateElmt =
    document.querySelector("#startDate");
const endDateElmt =
    document.querySelector("#endDate");
const priorityElmt =
    document.querySelector("#priority");
const statusElmt =
    document.querySelector("#status");
const projectForm =
    document.querySelector("#projectForm");
const projectList =
    document.querySelector("#projectList");
const submitBtn =
    document.querySelector("#submitBtn");
const modalTitle =
    document.querySelector("#exampleModalLabel");
const modal = new bootstrap.Modal(
    document.querySelector("#exampleModal")
);
// Store projects
let projects = [];
// Store editing project ID
let editProjectId = null;

// GET API - Fetch Projects

async function fetchData() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        projects = data;
        renderProjects(data);
    } catch (error) {
        console.log("Error:", error);
    } finally {
        console.log("API Called");
    }
}

// Display Projects

function renderProjects(projects) {
    if (projects.length === 0) {
        projectList.innerHTML = `
            <tr>
                <td colspan="8" class="text-center">
                    No Projects Found
                </td>
            </tr>
        `;
        return;
    }

    projectList.innerHTML = projects.map((proj, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>
                ${proj.ProjectName || proj.Details || ""}
                <br>
                ${proj.Details || ""}
            </td>
            <td>${proj.Department || ""}</td>
            <td>${proj.startDate || ""}</td>
            <td>${proj.EndDate || ""}</td>
            <td>${proj.priority || ""}</td>
            <td>${proj.status || ""}</td>
            <td>
                <div class="d-flex gap-2">
                    <button
                        class="btn btn-secondary btn-sm"
                        onclick="editProject('${proj.id}')"
                    >
                        <i class="fa-solid fa-pen"></i>
                        Edit
                    </button>
                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteProject('${proj.id}')"
                    >
                        <i class="fa-solid fa-trash"></i>
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join("");
}
// POST API - Add New Project

async function createNewProject(event) {
    event.preventDefault();
    const newProject = {
        ProjectName: projectDetailsELmt.value,
        Details: projectDetailsELmt.value,
        Department: departmentElmt.value,
        startDate: startDateELmt.value,
        EndDate: endDateELmt.value,
        priority: priorityELmt.value,
        status: statusELmt.value
    };

    if (newProject.EndDate < newProject.startDate) {
        alert("End Date cannot be before Start Date");
        return;
    }
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProject)
        });

        if (!response.ok) {
            throw new Error("Failed to add project");
        }

        const data = await response.json();
        console.log("Posted Successfully:", data);
        alert("Project Added Successfully!");
        projectForm.reset();
        modal.hide();
        await fetchData();
    } catch (error) {
        console.log("Error:", error);
        alert("Error Adding Project");
    }
}

// PUT API - Edit Project
function editProject(id) {
    const selectedProject = projects.find(
        proj => String(proj.id) === String(id)
    );
    if (!selectedProject) {
        alert("Project Not Found");
        return;
    }
    editProjectId = id;
    projectDetailsELmt.value =
        selectedProject.ProjectName || selectedProject.Details || "";
    departmentElmt.value =
        selectedProject.Department || "";
    startDateELmt.value =
        selectedProject.startDate || "";
    endDateELmt.value =
        selectedProject.EndDate || "";
    priorityElmt.value =
        selectedProject.priority || "";
    statusElmt.value =
        selectedProject.status || "";
    modalTitle.textContent = "Edit Project";
    submitBtn.textContent = "Update Project";
    modal.show();
}
// Update Project
async function updateProject(event) {
    event.preventDefault();
    const updatedProject = {
        ProjectName: projectDetailsELmt.value,
        Details: projectDetailsELmt.value,
        Department: departmentElmt.value,
        startDate: startDateELmt.value,
        EndDate: endDateELmt.value,
        priority: priorityElmt.value,
        status: statusElmt.value
    };
    if (updatedProject.EndDate < updatedProject.startDate) {
        alert("End Date cannot be before Start Date");
        return;
    }
    try {
        const response = await fetch(
            `${API_URL}/${editProjectId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedProject)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update project");
        }
        const data = await response.json();
        console.log("Updated Successfully:", data);
        alert("Project Updated Successfully!");
        projectForm.reset();
        modal.hide();
        editProjectId = null;
        await fetchData();
    } catch (error) {
        console.log("Error:", error);
        alert("Error Updating Project");
    }
}
// DELETE API - Delete Project
async function deleteProject(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this project?"
    );
    if (!confirmDelete) {
        return;
    }
    try {
        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete project");
        }


        const data = await response.json();

        console.log("Deleted Successfully:", data);

        alert("Project Deleted Successfully!");


        await fetchData();


    } catch (error) {

        console.log("Error:", error);

        alert("Error Deleting Project");

    }

}


// ==================================
// FORM SUBMIT EVENT
// ==================================

projectForm.addEventListener("submit", function(event) {

    if (editProjectId === null) {

        createNewProject(event);

    } else {

        updateProject(event);

    }

});


// ==================================
// ADD BUTTON RESET
// ==================================

document.querySelector("#exampleModal")
    .addEventListener("hidden.bs.modal", function() {

        projectForm.reset();

        editProjectId = null;

        modalTitle.textContent = "Add New Project";

        submitBtn.textContent = "Add Project";

    });


// ==================================
// PAGE LOAD
// ==================================

window.addEventListener("DOMContentLoaded", function() {

    fetchData();

});
