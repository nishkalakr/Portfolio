
function showWelcome() {
    alert("Welcome to Nishkala K R's Personal Website!");
}

$(document).ready(function() {

    $("#contactForm").submit(function(event) {

        event.preventDefault();

        var name = $("#name").val().trim();
        var email = $("#email").val().trim();
        var phone = $("#phone").val().trim();
        var subject = $("#subject").val().trim();
        var message = $("#message").val().trim();

        if (name === "" || email === "" || phone === "" ||
            subject === "" || message === "") {

            $("#result").css("color", "red");
            $("#result").text("Please fill in all the fields.");
            return;
        }

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $("#result").css("color", "red");
            $("#result").text("Please enter a valid email address.");
            return;
        }

        var phonePattern = /^[0-9]{10}$/;

        if (!phonePattern.test(phone)) {
            $("#result").css("color", "red");
            $("#result").text("Please enter a valid 10-digit phone number.");
            return;
        }

        $("#result").css("color", "green");

        $("#result").text(
            "Thank you! Your form has been validated successfully."
        );

        $("#contactForm")[0].reset();

    });

});
