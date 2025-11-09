document.addEventListener("DOMContentLoaded", () => {
  const bookingForm = document.getElementById("bookingForm");
  const loader = document.getElementById("loader");

  // 🟢 Your working Google Apps Script URL
  const scriptURL = "https://script.google.com/macros/s/AKfycbxEe6QbM6T6esY4rMdTpWL81DZBF-PPNK-Fl-avDYRvB3lLcwUxztzUTTLIV7zD6cC4Ug/exec";

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent form reload

    loader.style.display = "block";
    loader.textContent = "✅ Booking in process...";

    // Collect form data
    const formData = new FormData(bookingForm);

    // Send data to Google Sheet
    fetch(scriptURL, { method: "POST", body: formData })
      .then((response) => {
        if (response.ok) {
          loader.textContent = "✅ Booking submitted successfully!";
          setTimeout(() => {
            window.location.href = "thankyou.html"; // Redirect
          }, 1500);
          bookingForm.reset();
        } else {
          loader.textContent = "❌ Error submitting booking. Please try again.";
        }
      })
      .catch((error) => {
        console.error("Error!", error);
        loader.textContent = "❌ There was an error submitting your booking. Please try again.";
      });
  });
});