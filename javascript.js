const form = document.getElementById("registrationForm");
const successBox = document.getElementById("successBox");
const successSummary = document.getElementById("successSummary");
const resetBtn = document.getElementById("resetBtn");

// Optional: Replace this with your EC2 backend endpoint later, e.g. "http://<EC2_PUBLIC_IP>:3000/api/register"
const BACKEND_URL = null;

function clearErrors() {
  document.querySelectorAll(".error-msg").forEach((el) => {
    el.textContent = "";
  });
}

function validateForm(data) {
  let isValid = true;
  clearErrors();

  if (!data.fullName.trim()) {
    document.getElementById("nameError").textContent = "Full name is required.";
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    document.getElementById("emailError").textContent = "Email address is required.";
    isValid = false;
  } else if (!emailPattern.test(data.email.trim())) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    isValid = false;
  }

  const mobilePattern = /^[0-9]{10}$/;
  if (!data.mobile.trim()) {
    document.getElementById("mobileError").textContent = "Mobile number is required.";
    isValid = false;
  } else if (!mobilePattern.test(data.mobile.trim())) {
    document.getElementById("mobileError").textContent = "Mobile number must be exactly 10 digits.";
    isValid = false;
  }

  if (!data.course) {
    document.getElementById("courseError").textContent = "Please select a course.";
    isValid = false;
  }

  if (!data.gender) {
    document.getElementById("genderError").textContent = "Please select a gender.";
    isValid = false;
  }

  if (!data.password) {
    document.getElementById("passwordError").textContent = "Password is required.";
    isValid = false;
  } else if (data.password.length < 6) {
    document.getElementById("passwordError").textContent = "Password must be at least 6 characters.";
    isValid = false;
  }

  if (!data.confirmPassword) {
    document.getElementById("confirmPasswordError").textContent = "Please confirm your password.";
    isValid = false;
  } else if (data.password !== data.confirmPassword) {
    document.getElementById("confirmPasswordError").textContent = "Passwords do not match.";
    isValid = false;
  }

  return isValid;
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const selectedGender = document.querySelector('input[name="gender"]:checked');

  const formData = {
    fullName: document.getElementById("fullName").value,
    email: document.getElementById("email").value,
    mobile: document.getElementById("mobile").value,
    course: document.getElementById("course").value,
    gender: selectedGender ? selectedGender.value : "",
    password: document.getElementById("password").value,
    confirmPassword: document.getElementById("confirmPassword").value,
  };

  if (!validateForm(formData)) {
    return;
  }

  // If you later connect an EC2 backend, send data via fetch()
  if (BACKEND_URL) {
    try {
      const response = await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          mobile: formData.mobile.trim(),
          course: formData.course,
          gender: formData.gender,
          password: formData.password,
        }),
      });

      if (!response.ok) {
        throw new Error("Server error while registering.");
      }
    } catch (err) {
      alert("Could not connect to backend server: " + err.message);
      return;
    }
  }

  successSummary.textContent = `Welcome, ${formData.fullName.trim()}! You have been registered for ${formData.course} (${formData.gender}).`;
  form.classList.add("hidden");
  successBox.classList.remove("hidden");
});

resetBtn.addEventListener("click", function () {
  form.reset();
  clearErrors();
  successBox.classList.add("hidden");
  form.classList.remove("hidden");
});