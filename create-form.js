document.addEventListener("DOMContentLoaded", () => {
  const addQuestionBtn = document.getElementById("addQuestionBtn");
  const saveFormBtn = document.getElementById("saveFormBtn");
  const goToFillBtn = document.getElementById("goToFill");
  const createNewFormBtn = document.getElementById("createNewFormBtn");
  const questionsDiv = document.getElementById("questions");
  const linkContainer = document.getElementById("linkContainer");
  const shareableLinkInput = document.getElementById("shareableLink");
  const copyLinkBtn = document.getElementById("copyLinkBtn");

  addQuestion();

  addQuestionBtn.addEventListener("click", addQuestion);
  saveFormBtn.addEventListener("click", saveForm);

  goToFillBtn.addEventListener("click", () => {
    const link = localStorage.getItem("lastFormLink");
    if (link) {
      window.location.href = link;
    } else {
      alert("Please save a form first to get the fill form link.");
    }
  });

  createNewFormBtn.addEventListener("click", () => {
    if (confirm("Start a new form? Unsaved data will be lost.")) {
      localStorage.removeItem("allForms");
      localStorage.removeItem("formSchema");
      localStorage.removeItem("lastFormLink");
      location.reload();
    }
  });

  copyLinkBtn.addEventListener("click", () => {
    shareableLinkInput.select();
    shareableLinkInput.setSelectionRange(0, 99999);
    try {
      const successful = document.execCommand("copy");
      alert(successful ? "Link copied to clipboard!" : "Copy failed, please copy manually.");
    } catch {
      alert("Copy failed, please copy manually.");
    }
  });

  function addQuestion() {
    const questionDiv = document.createElement("div");
    questionDiv.classList.add("question-block");

    const qText = document.createElement("input");
    qText.type = "text";
    qText.placeholder = "Enter question text";

    const qType = document.createElement("select");
    qType.innerHTML = `
      <option value="short">Short Answer</option>
      <option value="paragraph">Paragraph</option>
      <option value="multiple-choice">Multiple Choice</option>
    `;

    const requiredLabel = document.createElement("label");
    requiredLabel.textContent = "Required: ";
    const requiredCheckbox = document.createElement("input");
    requiredCheckbox.type = "checkbox";
    requiredCheckbox.className = "required-toggle";
    requiredLabel.prepend(requiredCheckbox);

    const optionsContainer = document.createElement("div");
    optionsContainer.className = "options-container";

    qType.addEventListener("change", () => {
      optionsContainer.innerHTML = "";
      if (qType.value === "multiple-choice") {
        renderOptions(optionsContainer);
      }
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove Question";
    removeBtn.addEventListener("click", () => questionDiv.remove());

    questionDiv.appendChild(qText);
    questionDiv.appendChild(qType);
    questionDiv.appendChild(requiredLabel);
    questionDiv.appendChild(optionsContainer);
    questionDiv.appendChild(removeBtn);

    questionsDiv.appendChild(questionDiv);
  }

  function renderOptions(container) {
    container.innerHTML = "";

    const list = document.createElement("div");
    list.className = "options-list";

    function addOption(value = "") {
      const optionDiv = document.createElement("div");
      optionDiv.className = "option-block";

      const optionInput = document.createElement("input");
      optionInput.type = "text";
      optionInput.placeholder = "Option text";
      optionInput.value = value;

      const removeOptionBtn = document.createElement("button");
      removeOptionBtn.type = "button";
      removeOptionBtn.textContent = "X";
      removeOptionBtn.addEventListener("click", () => optionDiv.remove());

      optionDiv.appendChild(optionInput);
      optionDiv.appendChild(removeOptionBtn);
      list.appendChild(optionDiv);
    }

    addOption();
    addOption();

    const addOptionBtn = document.createElement("button");
    addOptionBtn.type = "button";
    addOptionBtn.textContent = "+ Add Option";
    addOptionBtn.addEventListener("click", () => addOption());

    container.appendChild(list);
    container.appendChild(addOptionBtn);
  }

  function saveForm() {
    const formTitle = document.getElementById("formTitle").value.trim();
    if (!formTitle) {
      alert("Form title cannot be empty.");
      return;
    }
    const formDescription = document.getElementById("formDescription").value.trim();

    const questions = [];
    try {
      document.querySelectorAll(".question-block").forEach(qb => {
        const questionText = qb.querySelector("input[type=text]").value.trim();
        const questionType = qb.querySelector("select").value;
        const isRequired = qb.querySelector(".required-toggle").checked;
        const options = [];

        if (!questionText) throw new Error("One or more questions are empty!");

        if (questionType === "multiple-choice") {
          qb.querySelectorAll(".option-block input").forEach(optInput => {
            const val = optInput.value.trim();
            if (val) options.push(val);
          });
          if (options.length < 2) throw new Error("Multiple choice questions require at least two options!");
        }

        questions.push({ questionText, questionType, options, required: isRequired });
      });
    } catch (error) {
      alert(error.message);
      return;
    }

    const formID = `form-${Date.now()}`;
    const formSchema = { formID, formTitle, formDescription, questions };

    const allForms = JSON.parse(localStorage.getItem("allForms")) || {};
    allForms[formID] = formSchema;
    localStorage.setItem("allForms", JSON.stringify(allForms));

    const shareableLink = `${window.location.origin}/fill-form.html?formID=${formID}`;

    shareableLinkInput.value = shareableLink;
    linkContainer.style.display = "block";
    localStorage.setItem("lastFormLink", shareableLink);

    console.log("Shareable form link:", shareableLink);
  }
});
