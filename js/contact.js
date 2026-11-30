/* =========================================================
   CONTACT PAGE - sends the form with Web3Forms
   without leaving the page, then shows a notification.
   t("...") gives a text in the chosen language (see js/lang.js).
   ========================================================= */

const form = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");

const notification = document.getElementById("notification");
const notificationText = document.getElementById("notification-text");
const notificationIcon = document.getElementById("notification-icon");
let hideTimer; // used to hide the notification after a few seconds


/* ---------- Show the notification ----------
   type is "success" or "error" */
function showNotification(message, type) {
  notificationText.textContent = message;

  // green check for success, warning sign for errors
  if (type === "success") {
    notificationIcon.className = "fa-solid fa-circle-check";
  } else {
    notificationIcon.className = "fa-solid fa-triangle-exclamation";
  }

  notification.className = "notification show " + type;

  // hide it after 5 seconds
  clearTimeout(hideTimer);
  hideTimer = setTimeout(function () {
    notification.classList.remove("show");
  }, 5000);
}

// clicking the notification closes it right away
notification.addEventListener("click", function () {
  notification.classList.remove("show");
});


/* ---------- Send the form ---------- */
form.addEventListener("submit", function (event) {
  // 1. Stop the browser from opening the Web3Forms page
  event.preventDefault();

  // 2. Show that something is happening
  submitBtn.disabled = true;
  submitBtn.textContent = t("contact.sending");

  // 3. Send all the fields of the form to Web3Forms
  fetch(form.action, {
    method: "POST",
    body: new FormData(form)
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (data.success) {
        // It worked: notification + empty the form
        showNotification(t("contact.success"), "success");
        form.reset();
      } else {
        // Web3Forms answered, but refused (wrong key, spam...)
        showNotification(t("contact.error") + data.message, "error");
      }
    })
    .catch(function () {
      // No internet or the service is down
      showNotification(t("contact.offline"), "error");
    })
    .finally(function () {
      // 4. Put the button back to normal
      submitBtn.disabled = false;
      submitBtn.textContent = t("contact.submit");
    });
});
