const students = [];

const submitValue = () => {
    let first_name = document.getElementById('first-name').value.trim();
    let last_name = document.getElementById('last-name').value.trim();
    let region = document.getElementById('region').value.trim();
    let score = document.getElementById('score').value.trim();

    if (first_name == "" || last_name == "" || region == "" || score == "") {
        Swal.fire({
            icon: "error",
            title: "Please Enter all Information Students..",
        });
        return;
    }
    
    students.push({ first_name, last_name, region, score });
    Swal.fire({
        title: "Add Students Is Success",
        icon: "success"
    });
    
    // Clear inputs after submission
    document.getElementById('first-name').value = "";
    document.getElementById('last-name').value = "";
    document.getElementById('region').value = "";
    document.getElementById('score').value = "";
};

const showArray = () => {
    if (students.length === 0) {
        Swal.fire({
            icon: "warning",
            title: "No students added yet",
        });
        return;
    }
    
    let show = "";
    students.forEach((item, index) => {
        show += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.first_name}</td>
                <td>${item.last_name}</td>
                <td>${item.region}</td>
                <td>${item.score}</td>
            </tr>
        `;
    });
    document.getElementById('show').innerHTML = show;
    document.getElementById('student-table').style.display = 'table';
};

const searchValue = () => {
    const searchFirst = document.getElementById('first-name').value.trim();
    const searchLast = document.getElementById('last-name').value.trim();
    
    if (searchFirst == "" && searchLast == "") {
        Swal.fire({
            icon: "warning",
            title: "Please enter a first name or last name to search.",
        });
        return;
    }
    
    let found = students
        .map((item, index) => ({ ...item, originalIndex: index }))
        .filter(i => {
            let firstNameMatch = searchFirst == "" || i.first_name.toLowerCase() == searchFirst.toLowerCase();
            let lastNameMatch = searchLast == "" || i.last_name.toLowerCase() == searchLast.toLowerCase();
            return firstNameMatch && lastNameMatch;
        });
    
    if (found.length > 0) {
        Swal.fire({
            title: "Search is Success",
            icon: "success"
        });
        let show = "";
        found.forEach((value) => {
            show += `
                <tr>
                    <td>${value.originalIndex + 1}</td>
                    <td>${value.first_name}</td>
                    <td>${value.last_name}</td>
                    <td>${value.region}</td>
                    <td>${value.score}</td>
                </tr>
            `;
        });
        document.getElementById('show').innerHTML = show;
        document.getElementById('student-table').style.display = 'table';
        
        // Clear search inputs after search
        document.getElementById('first-name').value = "";
        document.getElementById('last-name').value = "";
    } else {
        Swal.fire({
            icon: "error",
            title: "Students Is Not Found...!",
        });
    }
};