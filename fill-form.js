document.addEventListener("DOMContentLoaded", () => {
  const formTitleElem = document.getElementById("formTitle");
  const formDescriptionElem = document.getElementById("formDescription");
  const fillForm = document.getElementById("fillForm");
  const submitBtn = document.getElementById("submitBtn");
  const responseSection = document.getElementById("responseSection");
  const responseSummary = document.getElementById("responseSummary");
  const backToFillBtn = document.getElementById("backToFill");
  const createNewFormBtn = document.getElementById("createNewFormBtn");

  // Extract formID from URL query string
  const params = new URLSearchParams(window.location.search);
  const formID = params.get("formID");

  if (!formID) {
    alert("Invalid form link. Redirecting to form creator...");
    window.location.href = "index.html";
    return;
  }

  // Load all saved forms
  const allForms = JSON.parse(localStorage.getItem("allForms")) || {};
  const formSchema = allForms[formID];

  if (!formSchema) {
    alert("Form not found! Redirecting to form creator...");
    window.location.href = "index.html";
    return;
  }

  // Set form title and description
  formTitleElem.textContent = formSchema.formTitle;
  formDescriptionElem.textContent = formSchema.formDescription;

  // Dynamically build the form
  formSchema.questions.forEach((q, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.classList.add("question-block");

    const label = document.createElement("label");
    label.htmlFor = `q${index}`;
    label.textContent = q.questionText;
    questionDiv.appendChild(label);

    if (q.questionType === "short") {
      const input = document.createElement("input");
      input.type = "text";
      input.id = `q${index}`;
      input.name = `q${index}`;
      if (q.required) input.required = true;
      questionDiv.appendChild(input);

    } else if (q.questionType === "paragraph") {
      const textarea = document.createElement("textarea");
      textarea.id = `q${index}`;
      textarea.name = `q${index}`;
      textarea.rows = 4;
      if (q.required) textarea.required = true;
      questionDiv.appendChild(textarea);

    } else if (q.questionType === "multiple-choice") {
      q.options.forEach(option => {
        const optionLabel = document.createElement("label");
        optionLabel.style.display = "block";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = `q${index}`;
        radio.value = option;
        if (q.required) radio.required = true;

        optionLabel.appendChild(radio);
        optionLabel.appendChild(document.createTextNode(option));
        questionDiv.appendChild(optionLabel);
      });
    }

    fillForm.appendChild(questionDiv);
  });

  // Handle form submission
  submitBtn.addEventListener("click", (e) => {
    e.preventDefault();

    // Use HTML5 built-in form validation
    if (!fillForm.reportValidity()) return;

    // Collect answers
    const responses = formSchema.questions.map((q, i) => {
      const inputName = `q${i}`;
      let answer = "";

      if (q.questionType === "short" || q.questionType === "paragraph") {
        answer = fillForm.elements[inputName].value.trim();
      } else if (q.questionType === "multiple-choice") {
        const selected = fillForm.querySelector(`input[name="${inputName}"]:checked`);
        answer = selected ? selected.value : "";
      }

      return { question: q.questionText, answer };
    });

    // Save responses keyed by formID
    const allResponses = JSON.parse(localStorage.getItem("formResponses")) || {};
    allResponses[formID] = allResponses[formID] || [];
    allResponses[formID].push(responses);
    localStorage.setItem("formResponses", JSON.stringify(allResponses));

    // Show confirmation and summary
    fillForm.style.display = "none";
    submitBtn.style.display = "none";
    responseSummary.innerHTML = "";
    responses.forEach(({ question, answer }) => {
      const p = document.createElement("p");
      p.textContent = `${question}: ${answer || "No answer"}`;
      responseSummary.appendChild(p);
    });
    responseSection.style.display = "block";
  });

  // Reset form for another response
  backToFillBtn.addEventListener("click", () => {
    responseSection.style.display = "none";
    fillForm.style.display = "block";
    submitBtn.style.display = "inline-block";
    fillForm.reset();
  });
  // Persistent Create New Form button to start fresh form creation
  createNewFormBtn.addEventListener("click", () => {
    if (confirm("Create new form? Unsaved responses will be lost.")) {
      localStorage.removeItem("formSchema");
      localStorage.removeItem("formResponses");
      window.location.href = "index.html";
    }
  });
  });
  goToFillBtn.addEventListener("click", () => {
    const link = localStorage.getItem("lastFormLink");
    if (link) {
        window.location.href = link;  // Redirect to the actual dynamic form link
    } else {
        alert("Please save a form first to get the fill form link.");
    }
});


