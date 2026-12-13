function validateLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "Kavi" && password === "125") {

        document.getElementById("message").innerHTML =
            "Welcome Kavi!, You have successfully logged in.";

        document.getElementById("message").style.color = "purple";

    } else {

        document.getElementById("message").innerHTML =
            "Oops! Invalid Username or Password.";

        document.getElementById("message").style.color = "pink";
    }

    return false;
}