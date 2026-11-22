const form = document.getElementById("signup-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const age = Number(document.getElementById("age").value);

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    if (email === "") {
        alert("Please enter your email.");
        return;
    }

    if (password === "") {
        alert("Please enter your password.");
        return;
    }

    if (age < 18 || age > 85 || document.getElementById("age").value === "") {
        alert("Please enter an age from 18 to 85.");
        return;
    }

    const selectedAttendance =
        document.querySelector('input[name="attendance"]:checked');

    const formData = {
        name: name,
        email: email,
        password: password,
        phone: document.getElementById("phone").value,
        age: age,
        date: document.getElementById("date").value,
        attendance: selectedAttendance ? selectedAttendance.value : "",
        country: document.getElementById("country").value,
        message: document.getElementById("message").value,
        agree: document.getElementById("agree").checked
    };

    console.log(formData);

    const request = new XMLHttpRequest();
    const query = encodeURIComponent(JSON.stringify(formData));

    request.open("GET", "signup.json?data=" + query, true);

    request.onload = function () {
        if (request.status === 200) {
            const response = JSON.parse(request.responseText);
            document.getElementById("result").textContent = response.message;
            form.reset();
        } else {
            alert("There was a problem getting the response.");
        }
    };

    request.onerror = function () {
        alert("The request did not work. Check that you are using Live Server or your GitHub Pages site.");
    };

    request.send();
});