document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("feedbackForm");
    const list = document.getElementById("feedbackList");

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

    function displayFeedback() {
        list.innerHTML = "";
        feedbacks.forEach(fb => {
            let li = document.createElement("li");
            li.textContent = fb.name + ": " + fb.message;
            list.appendChild(li);
        });
    }

    displayFeedback();

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const message = document.getElementById("message").value;

        feedbacks.push({ name, message });

        localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

        form.reset();
        displayFeedback();
    });

});
