import { API_KEY } from "./env.js";
import { getPrompt } from "./prompt.js";

const helpButton = document.querySelector("#help");
const helpBody = document.querySelector("#help-body");

if (helpButton && helpBody) {
  helpButton.addEventListener("click", async () => {
    // helpBody.textContent = "I'm finding help for you..."; // (Headings now handled by HTML)

    if (API_KEY.includes("REPLACE_WITH_YOUR_API_KEY")) {
      helpBody.textContent = "Please update your API key in env.js to see my advice.";
      return;
    }

    try {
      const prompt = getPrompt();
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await response.json();
      const aiResponse =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "I'm sorry, I couldn't get a response. Please try again later.";
      helpBody.textContent = aiResponse;
    } catch (err) {
      console.error(err);
      helpBody.textContent = "Please check your connection to see my advice.";
    }
  });
}

// Contact Form Logic
const contactForm = document.querySelector("#contactForm");
const submitButton = document.querySelector("#submitButton");

if (contactForm && submitButton) {
  submitButton.classList.remove("disabled");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const originalText = submitButton.textContent;
    submitButton.textContent = "Sending...";
    submitButton.disabled = true;

    // Simulate sending
    setTimeout(() => {
      alert("Message sent successfully! Thank you for contacting us.");
      submitButton.textContent = originalText;
      submitButton.disabled = false;
      contactForm.reset();
    }, 1500);
  });
}
