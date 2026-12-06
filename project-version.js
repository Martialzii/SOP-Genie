const template = document.createElement("template");
const gradeDescriptions = {
  A: "Excellent: complete, reliable, and polished.",
  B: "Strong: works well with only minor gaps.",
  C: "Satisfactory: core requirements are met; improvements remain.",
  D: "Needs improvement: significant gaps affect readiness.",
  E: "Unsatisfactory: major requirements are not met.",
  F: "Incomplete: not functional or not ready for use.",
};

template.innerHTML = `
  <style>
    :host {
      display: block;
      max-width: 1056px;
      margin: 0 auto;
      color: #17233d;
      font: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button,
    input,
    select,
    textarea {
      font: inherit;
    }

    button,
    select {
      cursor: pointer;
    }

    .version-card {
      overflow: hidden;
      border: 1px solid #e2e7ef;
      border-radius: 14px;
      background: #fff;
      box-shadow: 0 12px 36px rgba(40, 62, 103, 0.06);
    }

    .version-summary {
      display: flex;
      width: 100%;
      min-height: 86px;
      align-items: center;
      justify-content: space-between;
      padding: 16px 22px;
      border: 0;
      color: inherit;
      background: #fff;
      text-align: left;
    }

    .version-summary:hover {
      background: #fbfcfe;
    }

    .version-title,
    .summary-meta {
      display: flex;
      align-items: center;
    }

    .version-title {
      gap: 14px;
    }

    .version-icon {
      display: grid;
      width: 48px;
      height: 48px;
      place-items: center;
      border-radius: 10px;
      color: #3b64ad;
      background: #edf3ff;
    }

    .version-icon svg {
      width: 25px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.7;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .label,
    .field > span,
    .release-meta span,
    .section-heading {
      color: #7a8699;
      font-size: 12px;
      font-weight: 700;
    }

    .version-title strong {
      display: block;
      margin-top: 4px;
      color: #1d2c47;
      font-size: 18px;
    }

    .summary-meta {
      gap: 18px;
    }

    .build-grade-summary {
      color: #78859a;
      font-size: 12px;
    }

    .build-grade-summary strong {
      color: #39475d;
      font-weight: 700;
    }

    .status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      color: #4d5b70;
      font-size: 13px;
      font-weight: 700;
    }

    .status > span:first-child {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #4eaa78;
      box-shadow: 0 0 0 3px #eaf7ef;
    }

    .chevron {
      width: 18px;
      fill: none;
      stroke: #7c889b;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: transform 180ms ease;
    }

    .version-card.collapsed .chevron {
      transform: rotate(-90deg);
    }

    .version-details {
      max-height: 760px;
      padding: 22px;
      border-top: 1px solid #edf0f5;
      opacity: 1;
      overflow: hidden;
      transition: max-height 220ms ease, padding 220ms ease, opacity 150ms ease;
    }

    .version-card.collapsed .version-details {
      max-height: 0;
      padding-top: 0;
      padding-bottom: 0;
      border-top-color: transparent;
      opacity: 0;
    }

    .field-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .field-help {
      margin: 0;
      color: #78859a;
      font-size: 12px;
      line-height: 1.45;
    }

    .field input,
    .field select,
    .release-notes textarea {
      width: 100%;
      border: 1px solid #dde4ee;
      border-radius: 8px;
      color: #24324a;
      background: #fff;
      outline: none;
      transition: border-color 150ms ease, box-shadow 150ms ease;
    }

    .field input,
    .field select {
      height: 44px;
      padding: 0 12px;
    }

    .field input:focus,
    .field select:focus,
    .release-notes textarea:focus {
      border-color: #718dc4;
      box-shadow: 0 0 0 3px rgba(49, 89, 168, 0.09);
    }

    .release-notes {
      margin-top: 18px;
    }

    .dependencies {
      margin-top: 22px;
    }

    .dependencies-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .dependencies-heading h2 {
      margin: 0;
      color: #39475d;
      font-size: 15px;
    }

    .dependencies-heading p {
      margin: 4px 0 0;
    }

    .dependency-list {
      display: grid;
      gap: 12px;
      margin-top: 14px;
    }

    .dependency-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
      align-items: end;
      gap: 12px;
    }

    .dependency-remove {
      min-height: 44px;
      padding: 0 8px;
      border: 0;
      color: #66748a;
      background: transparent;
      font-weight: 700;
    }

    .dependency-remove:hover {
      color: #a43939;
    }

    .dependency-empty {
      margin: 12px 0 0;
    }

    .section-heading {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
    }

    .section-heading span:last-child {
      color: #a0a8b6;
      font-weight: 600;
    }

    .release-notes textarea {
      min-height: 96px;
      resize: vertical;
      padding: 12px;
      line-height: 1.55;
    }

    .release-meta {
      display: grid;
      grid-template-columns: 1fr 1fr;
      margin-top: 18px;
      padding: 16px 0;
      border-top: 1px solid #edf0f5;
      border-bottom: 1px solid #edf0f5;
    }

    .release-meta div {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .release-meta strong {
      color: #39475d;
      font-size: 13px;
    }

    .card-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      padding-top: 18px;
    }

    .primary-button,
    .text-button {
      min-height: 42px;
      border-radius: 9px;
      font-weight: 700;
    }

    .text-button {
      padding: 0 14px;
      border: 0;
      color: #66748a;
      background: transparent;
    }

    .primary-button {
      padding: 0 17px;
      border: 1px solid #3159a8;
      color: #fff;
      background: #3159a8;
      box-shadow: 0 4px 12px rgba(49, 89, 168, 0.16);
    }

    .primary-button:hover {
      background: #294d96;
    }

    @media (max-width: 1120px) {
      :host {
        margin-right: 32px;
        margin-left: 32px;
      }
    }

    @media (max-width: 640px) {
      .version-summary {
        min-height: 78px;
        padding: 14px 16px;
      }

      .version-icon {
        width: 42px;
        height: 42px;
      }

      .status {
        display: none;
      }

      .field-grid,
      .release-meta {
        grid-template-columns: 1fr;
      }

      .dependency-row {
        grid-template-columns: minmax(0, 1fr) auto;
        grid-template-areas:
          "name remove"
          "version remove";
      }

      .dependency-name-field {
        grid-area: name;
      }

      .dependency-version-field {
        grid-area: version;
      }

      .dependency-remove {
        grid-area: remove;
      }

      .release-meta {
        gap: 14px;
      }

      .version-details {
        padding: 16px;
      }
    }
  </style>
  <section class="version-card" id="version-card">
    <button
      class="version-summary"
      type="button"
      id="version-toggle"
      aria-expanded="true"
      aria-controls="version-details"
    >
      <span class="version-title">
        <span class="version-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M20 7 12 3 4 7v10l8 4 8-4V7Z" />
            <path d="m4 7 8 4 8-4M12 11v10" />
          </svg>
        </span>
        <span>
          <span class="label">Project version</span>
          <strong id="summary-version"></strong>
        </span>
      </span>
      <span class="summary-meta">
        <span class="status"><span></span> <span id="summary-status"></span></span>
        <span class="build-grade-summary">
          Build <strong id="summary-build-number"></strong>
          <span aria-hidden="true">·</span>
          Grade <strong id="summary-grade"></strong>
          <span aria-hidden="true">·</span>
          Dependencies <strong id="summary-dependency-count">0</strong>
        </span>
        <svg class="chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </button>

    <div class="version-details" id="version-details">
      <div class="field-grid">
        <label class="field">
          <span>Major version</span>
          <input id="major-input" type="number" min="0" max="999999999" step="1" required />
        </label>
        <label class="field">
          <span>Minor version</span>
          <input id="minor-input" type="number" min="0" max="999999999" step="1" required />
        </label>
        <label class="field">
          <span>Patch version</span>
          <input id="patch-input" type="number" min="0" max="999999999" step="1" required />
        </label>
        <label class="field">
          <span>Build number</span>
          <input id="build-number-input" type="text" maxlength="32" />
        </label>
        <label class="field">
          <span>Project grade</span>
          <select id="grade-input" aria-describedby="grade-description">
            <option value="">Select a grade</option>
            <option value="A">A - Excellent</option>
            <option value="B">B - Strong</option>
            <option value="C">C - Satisfactory</option>
            <option value="D">D - Needs improvement</option>
            <option value="E">E - Unsatisfactory</option>
            <option value="F">F - Incomplete</option>
          </select>
          <p class="field-help" id="grade-description" aria-live="polite"></p>
        </label>
        <label class="field">
          <span>Release status</span>
          <select id="status-input">
            <option>Stable</option>
            <option>Beta</option>
            <option>In development</option>
            <option>Archived</option>
          </select>
        </label>
      </div>

      <section class="dependencies" aria-labelledby="dependencies-heading">
        <div class="dependencies-heading">
          <div>
            <h2 id="dependencies-heading">Build dependencies</h2>
            <p class="field-help">Record each dependency and the exact version used.</p>
          </div>
          <button class="text-button" type="button" id="add-dependency">+ Add dependency</button>
        </div>
        <div class="dependency-list" id="dependency-list"></div>
        <p class="field-help dependency-empty" id="dependency-empty">
          No dependencies recorded for this build.
        </p>
      </section>

      <div class="release-notes">
        <div class="section-heading">
          <span>Release notes</span>
          <span id="character-count"></span>
        </div>
        <textarea id="notes-input" maxlength="500"></textarea>
      </div>

      <div class="release-meta">
        <div>
          <span>Last updated</span>
          <strong id="updated-date"></strong>
        </div>
        <div>
          <span>Updated by</span>
          <strong id="updated-by"></strong>
        </div>
      </div>

      <div class="card-actions">
        <button class="text-button" type="button" id="cancel-button">Cancel</button>
        <button class="primary-button" type="button" id="save-button">Save changes</button>
      </div>
    </div>
  </section>
`;

export class ProjectVersion extends HTMLElement {
  static observedAttributes = [
    "project-id",
    "version",
    "build-number",
    "dependencies",
    "grade",
    "status",
    "updated-date",
    "updated-by",
    "notes",
  ];

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.append(template.content.cloneNode(true));
  }

  connectedCallback() {
    if (this.initialized) {
      return;
    }

    this.card = this.shadowRoot.querySelector("#version-card");
    this.toggle = this.shadowRoot.querySelector("#version-toggle");
    this.majorInput = this.shadowRoot.querySelector("#major-input");
    this.minorInput = this.shadowRoot.querySelector("#minor-input");
    this.patchInput = this.shadowRoot.querySelector("#patch-input");
    this.buildNumberInput = this.shadowRoot.querySelector("#build-number-input");
    this.gradeInput = this.shadowRoot.querySelector("#grade-input");
    this.summaryVersion = this.shadowRoot.querySelector("#summary-version");
    this.summaryBuildNumber = this.shadowRoot.querySelector("#summary-build-number");
    this.summaryGrade = this.shadowRoot.querySelector("#summary-grade");
    this.summaryDependencyCount = this.shadowRoot.querySelector("#summary-dependency-count");
    this.dependencyList = this.shadowRoot.querySelector("#dependency-list");
    this.emptyDependencies = this.shadowRoot.querySelector("#dependency-empty");
    this.addDependencyButton = this.shadowRoot.querySelector("#add-dependency");
    this.statusInput = this.shadowRoot.querySelector("#status-input");
    this.summaryStatus = this.shadowRoot.querySelector("#summary-status");
    this.gradeDescription = this.shadowRoot.querySelector("#grade-description");
    this.notesInput = this.shadowRoot.querySelector("#notes-input");
    this.characterCount = this.shadowRoot.querySelector("#character-count");

    this.initialized = true;
    this.values = this.readAttributes();
    this.renderValues();
    this.bindEvents();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue || !this.initialized) {
      return;
    }

    this.values = this.readAttributes();
    this.renderValues();
  }

  readAttributes() {
    const version = this.getAttribute("version") || "";
    const versionParts = this.parseVersion(version);
    const dependencies = this.parseDependencies(this.getAttribute("dependencies"));

    return {
      projectId: this.getAttribute("project-id") || "",
      version,
      ...versionParts,
      buildNumber: this.getAttribute("build-number") || "",
      dependencies,
      grade: this.getAttribute("grade") || "",
      status: this.getAttribute("status") || "Stable",
      notes: this.getAttribute("notes") || "",
      updatedDate: this.getAttribute("updated-date") || "Not available",
      updatedBy: this.getAttribute("updated-by") || "Unknown",
    };
  }

  parseDependencies(serializedDependencies) {
    if (!serializedDependencies) {
      return [];
    }

    const dependencies = JSON.parse(serializedDependencies);

    if (
      !Array.isArray(dependencies) ||
      dependencies.some(
        (dependency) =>
          !dependency ||
          typeof dependency.name !== "string" ||
          !dependency.name.trim() ||
          typeof dependency.version !== "string" ||
          !dependency.version.trim(),
      )
    ) {
      throw new TypeError('The "dependencies" attribute must be a JSON array of name/version objects.');
    }

    return dependencies.map(({ name, version }) => ({
      name: name.trim(),
      version: version.trim(),
    }));
  }

  parseVersion(version) {
    const match = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(version.trim());

    return match
      ? { major: match[1], minor: match[2], patch: match[3] }
      : { major: "", minor: "", patch: "" };
  }

  renderValues() {
    const {
      version,
      major,
      minor,
      patch,
      buildNumber,
      dependencies,
      grade,
      status,
      notes,
      updatedDate,
      updatedBy,
    } = this.values;

    this.majorInput.value = major;
    this.minorInput.value = minor;
    this.patchInput.value = patch;
    this.buildNumberInput.value = buildNumber;
    this.renderDependencies(dependencies);
    this.gradeInput.value = grade;
    this.statusInput.value = status;
    this.notesInput.value = notes;
    this.summaryVersion.textContent = `v${version}`;
    this.summaryBuildNumber.textContent = buildNumber || "—";
    this.summaryGrade.textContent = grade || "—";
    this.summaryStatus.textContent = status;
    this.gradeDescription.textContent =
      gradeDescriptions[grade] || "Choose the grade that best reflects the project's current readiness.";
    this.shadowRoot.querySelector("#updated-date").textContent = updatedDate;
    this.shadowRoot.querySelector("#updated-by").textContent = updatedBy;
    this.updateCharacterCount();
  }

  renderDependencies(dependencies) {
    this.dependencyList.replaceChildren();

    for (const dependency of dependencies) {
      this.dependencyList.append(this.createDependencyRow(dependency));
    }

    this.updateDependencySummary();
  }

  updateDependencySummary() {
    const rows = [...this.dependencyList.querySelectorAll(".dependency-row")];
    const completeRows = rows.filter((row) => {
      const inputs = row.querySelectorAll("input");
      return inputs[0].value.trim() && inputs[1].value.trim();
    });

    this.emptyDependencies.hidden = rows.length > 0;
    this.summaryDependencyCount.textContent = String(completeRows.length);
  }

  createDependencyRow(dependency) {
    const row = this.ownerDocument.createElement("div");
    row.className = "dependency-row";

    const nameLabel = this.ownerDocument.createElement("label");
    nameLabel.className = "field dependency-name-field";
    const nameCaption = this.ownerDocument.createElement("span");
    nameCaption.textContent = "Dependency";
    const nameInput = this.ownerDocument.createElement("input");
    nameInput.type = "text";
    nameInput.maxLength = 100;
    nameInput.placeholder = "Package or tool name";
    nameInput.setAttribute("aria-label", "Dependency name");
    nameInput.value = dependency.name;
    nameLabel.append(nameCaption, nameInput);

    const versionLabel = this.ownerDocument.createElement("label");
    versionLabel.className = "field dependency-version-field";
    const versionCaption = this.ownerDocument.createElement("span");
    versionCaption.textContent = "Pinned version";
    const versionInput = this.ownerDocument.createElement("input");
    versionInput.type = "text";
    versionInput.maxLength = 100;
    versionInput.placeholder = "Exact version or revision";
    versionInput.setAttribute("aria-label", "Dependency version");
    versionInput.value = dependency.version;
    versionLabel.append(versionCaption, versionInput);

    const removeButton = this.ownerDocument.createElement("button");
    removeButton.type = "button";
    removeButton.className = "dependency-remove";
    removeButton.textContent = "Remove";
    removeButton.setAttribute(
      "aria-label",
      `Remove ${dependency.name || "dependency"}`,
    );

    row.append(nameLabel, versionLabel, removeButton);
    return row;
  }

  readDependenciesFromForm() {
    const rows = [...this.dependencyList.querySelectorAll(".dependency-row")];

    for (const row of rows) {
      const inputs = row.querySelectorAll("input");
      const name = inputs[0].value.trim();
      const version = inputs[1].value.trim();

      if (!name || !version) {
        const invalidInput = !name ? inputs[0] : inputs[1];
        invalidInput.setCustomValidity("Enter both a dependency name and its pinned version.");
        invalidInput.reportValidity();
        return null;
      }
    }

    return rows.map((row) => {
      const [nameInput, versionInput] = row.querySelectorAll("input");
      return {
        name: nameInput.value.trim(),
        version: versionInput.value.trim(),
      };
    });
  }

  bindEvents() {
    this.toggle.addEventListener("click", () => {
      const expanded = this.toggle.getAttribute("aria-expanded") === "true";
      this.toggle.setAttribute("aria-expanded", String(!expanded));
      this.card.classList.toggle("collapsed", expanded);
    });

    this.notesInput.addEventListener("input", () => this.updateCharacterCount());
    this.gradeInput.addEventListener("change", () => {
      this.gradeDescription.textContent =
        gradeDescriptions[this.gradeInput.value] ||
        "Choose the grade that best reflects the project's current readiness.";
    });

    this.addDependencyButton.addEventListener("click", () => {
      const row = this.createDependencyRow({ name: "", version: "" });
      this.dependencyList.append(row);
      this.emptyDependencies.hidden = true;
      row.querySelector("input").focus();
    });

    this.dependencyList.addEventListener("input", (event) => {
      if (event.target instanceof HTMLInputElement) {
        event.target.setCustomValidity("");
        this.updateDependencySummary();
      }
    });

    this.dependencyList.addEventListener("click", (event) => {
      const button = event.target.closest(".dependency-remove");
      if (button) {
        button.closest(".dependency-row").remove();
        this.updateDependencySummary();
      }
    });

    this.shadowRoot.querySelector("#save-button").addEventListener("click", () => {
      const versionInputs = [this.majorInput, this.minorInput, this.patchInput];
      const invalidInput = versionInputs.find(
        (input) => !input.value || !input.validity.valid || !Number.isSafeInteger(Number(input.value)),
      );

      if (invalidInput) {
        invalidInput.reportValidity();
        return;
      }

      const dependencies = this.readDependenciesFromForm();
      if (!dependencies) {
        return;
      }

      const [major, minor, patch] = versionInputs.map((input) => String(Number(input.value)));
      const version = `${major}.${minor}.${patch}`;
      const saved = {
        projectId: this.values.projectId,
        version,
        major,
        minor,
        patch,
        buildNumber: this.buildNumberInput.value.trim(),
        dependencies,
        grade: this.gradeInput.value.trim(),
        status: this.statusInput.value,
        notes: this.notesInput.value,
      };

      this.values = { ...this.values, ...saved };
      this.renderValues();
      this.dispatchEvent(
        new CustomEvent("project-version-change", {
          bubbles: true,
          composed: true,
          detail: saved,
        }),
      );
    });

    this.shadowRoot.querySelector("#cancel-button").addEventListener("click", () => {
      this.renderValues();
      this.card.classList.add("collapsed");
      this.toggle.setAttribute("aria-expanded", "false");
    });
  }

  updateCharacterCount() {
    this.characterCount.textContent = `${this.notesInput.value.length} / 500`;
  }
}

if (!customElements.get("project-version")) {
  customElements.define("project-version", ProjectVersion);
}
