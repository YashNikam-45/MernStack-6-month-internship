
async function fetchData() {
    try {
        const response = await fetch(
            "https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects"
        );

        const data = await response.json();

        renderProjects(data);

    } catch (err) {
        console.log("Error:", err);
    } finally {
        console.log("API Called");
    }
}

function renderProjects(projects) {

    document.querySelector("#projectList").innerHTML =
        projects.map((proj, i) => `
            <tr>
                <td scope="col">${i + 1}</td>
                <td scope="col">
                    ${proj.ProjectName}
                    <br>
                    ${proj.Details || ""}
                </td>
                <td scope="col">${proj.Department}</td>
                <td scope="col">${proj.startDate}</td>
                <td scope="col">${proj.EndDate}</td>
                <td scope="col">${proj.priority}</td>
                <td scope="col">${proj.status}</td>
                <td scope="col">
                <div class="d-flex gap-2">
                <button class="btn btn-secondary btn-sm"><i class="fa-solid fa-pen"></i>Edit</button>
                <button class="btn btn-danger btn-sm"><i class="fa-solid fa-delete-left"></i>Delete</button>
                </div>
                </td>
            </tr>
        `).join("");
}

window.addEventListener("DOMContentLoaded", () => {
    fetchData();
});
