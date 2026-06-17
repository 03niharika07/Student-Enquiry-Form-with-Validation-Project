function validateForm() {
    let isValid = true;

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let course = document.getElementById("course").value;
    let message = document.getElementById("message").value.trim();

    let nameError = document.getElementById("nameError");
    let phoneError = document.getElementById("phoneError");
    let emailError = document.getElementById("emailError");
    let courseError = document.getElementById("courseError");
    let messageError = document.getElementById("messageError");
    let formResult = document.getElementById("formResult");

    nameError.innerHTML = "";
    phoneError.innerHTML = "";
    emailError.innerHTML = "";
    courseError.innerHTML = "";
    messageError.innerHTML = "";
    formResult.innerHTML = "";
    formResult.className = "";

    if (name === "") {
        nameError.innerHTML = "Name is required.";
        isValid = false;
    } else if (name.length < 3) {
        nameError.innerHTML = "Name must be at least 3 characters.";
        isValid = false;
    }

    let phonePattern = /^[0-9]{10}$/;
    if (phone === "") {
        phoneError.innerHTML = "Phone number is required.";
        isValid = false;
    } else if (!phonePattern.test(phone)) {
        phoneError.innerHTML = "Enter a valid 10-digit phone number.";
        isValid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailError.innerHTML = "Email is required.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.innerHTML = "Enter a valid email address.";
        isValid = false;
    }

    if (course === "") {
        courseError.innerHTML = "Please select a course.";
        isValid = false;
    }

    if (message === "") {
        messageError.innerHTML = "Message is required.";
        isValid = false;
    } else if (message.length < 10) {
        messageError.innerHTML = "Message must be at least 10 characters.";
        isValid = false;
    }

    if (isValid) {
        formResult.innerHTML = "Enquiry submitted successfully!";
        formResult.className = "success";
        document.getElementById("enquiryForm").reset();
    } else {
        formResult.innerHTML = "Please correct the errors and submit again.";
        formResult.className = "error";
    }

    return false;
}
