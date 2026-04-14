/* ===========================
   JAVASCRIPT FILE
   Covers: Arrays, Objects,
   DOM Manipulation, Events,
   Form Validation, Functions
   =========================== */


/* -----------------------------------
   ARRAY OF OBJECTS
   This is our "database" — stores
   all complaints as JS objects
   inside an array
----------------------------------- */
var complaints = [];

/* Counter to auto-generate complaint IDs */
var nextId = 3;



function validateForm() {

    /* DOM MANIPULATION: get element by ID and read its value */
    var name        = document.getElementById("name").value;
    var email       = document.getElementById("email").value;
    var category    = document.getElementById("category").value;
    var subject     = document.getElementById("subject").value;
    var description = document.getElementById("description").value;

    /* Get selected radio button value */
    var priorityOptions = document.getElementsByName("priority");
    var priority = "";
    for (var i = 0; i < priorityOptions.length; i++) {
        if (priorityOptions[i].checked) {
            priority = priorityOptions[i].value;
        }
    }

    /* Checkbox */
    var agree = document.getElementById("agree").checked;

    /* Variable to track if form is valid */
    var isValid = true;

    /* --- Clear previous error messages using DOM --- */
    document.getElementById("nameError").innerText        = "";
    document.getElementById("emailError").innerText       = "";
    document.getElementById("categoryError").innerText    = "";
    document.getElementById("subjectError").innerText     = "";
    document.getElementById("descriptionError").innerText = "";
    document.getElementById("priorityError").innerText    = "";
    document.getElementById("agreeError").innerText       = "";

    /* --- Validate each field --- */

    /* Name: must not be empty */
    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required.";
        isValid = false;
    }

    /* Email: must not be empty and must contain @ */
    if (email === "") {
        document.getElementById("emailError").innerText = "Email is required.";
        isValid = false;
    } else if (email.indexOf("@") === -1) {
        document.getElementById("emailError").innerText = "Enter a valid email address.";
        isValid = false;
    }

    /* Category: must be selected */
    if (category === "") {
        document.getElementById("categoryError").innerText = "Please select a category.";
        isValid = false;
    }

    /* Subject: must not be empty */
    if (subject === "") {
        document.getElementById("subjectError").innerText = "Subject is required.";
        isValid = false;
    }

    /* Description: must not be empty */
    if (description === "") {
        document.getElementById("descriptionError").innerText = "Description is required.";
        isValid = false;
    }

    /* Priority: a radio button must be selected */
    if (priority === "") {
        document.getElementById("priorityError").innerText = "Please select a priority.";
        isValid = false;
    }

    /* Checkbox: must be checked */
    if (!agree) {
        document.getElementById("agreeError").innerText = "Please confirm the information.";
        isValid = false;
    }

    /* --- If all fields are valid, submit the form --- */
    if (isValid) {
        submitComplaint(name, email, category, subject, description, priority);
    }

    /* return false stops the page from refreshing */
    return false;
}


/* -----------------------------------
   SUBMIT COMPLAINT FUNCTION
   Creates a new JS object and pushes
   it into the complaints array
----------------------------------- */
function submitComplaint(name, email, category, subject, description, priority) {

    /* Create a new complaint OBJECT */
    var newComplaint = {
        id:          nextId,
        name:        name,
        email:       email,
        category:    category,
        subject:     subject,
        description: description,
        priority:    priority,
        status:      "Pending"
    };

    /* Push the new object into the complaints ARRAY */
    complaints.push(newComplaint);

    /* Increment the ID counter */
    nextId = nextId + 1;

    /* --- DOM MANIPULATION: hide form, show success message --- */
    document.getElementById("complaintForm").style.display  = "none";
    document.getElementById("successMessage").style.display = "block";
}


/* -----------------------------------
   LOAD COMPLAINTS TABLE FUNCTION
   Runs when view.html page loads
   Fills the HTML table using DOM
----------------------------------- */
function loadComplaints() {

    /* Get the tbody element using DOM */
    var tableBody = document.getElementById("tableBody");

    /* Only run if the table exists on this page */
    if (tableBody === null) {
        return;
    }

    /* If no complaints exist, show the no-data message */
    if (complaints.length === 0) {
        document.getElementById("noData").style.display = "block";
        return;
    }

    /* Clear any existing rows */
    tableBody.innerHTML = "";

    /* LOOP through the complaints array */
    for (var i = 0; i < complaints.length; i++) {

        /* Get each complaint object */
        var complaint = complaints[i];

        /* DOM: create a new table row element */
        var row = document.createElement("tr");

        /* DOM: set the row's HTML content using object properties */
        row.innerHTML =
            "<td>" + complaint.id       + "</td>" +
            "<td>" + complaint.name     + "</td>" +
            "<td>" + complaint.category + "</td>" +
            "<td>" + complaint.subject  + "</td>" +
            "<td>" + complaint.priority + "</td>" +
            "<td>" + complaint.status   + "</td>";

        /* DOM: append the row to the table body */
        tableBody.appendChild(row);
    }
}


/* -----------------------------------
   EVENT: window.onload
   This event fires when the page
   fully loads — used to auto-load
   the complaints table on view.html
----------------------------------- */
window.onload = function() {
    loadComplaints();
};