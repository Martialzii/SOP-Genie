# SOP-Genie 🧞‍♂️
### Automated AI Technical Documentation for Hardware Restoration

**SOP-Genie** is an AI-powered agent built to help technical vendors transform messy terminal logs into high-end professional Standard Operating Procedures (SOPs).

## 🚀 Vision
In the high-paced hardware repair market, documentation is often skipped. **SOP-Genie** ensures that every repair, registry fix, and driver restoration is documented professionally for the client, increasing the perceived value of the technical work.

## 🛠 Features
- **PowerShell/CMD Log Parsing**: Paste raw logs directly from the terminal.[cite: 1]
- **AI Formatting**: Uses Google Gemini to intelligently group actions into "Problem," "Resolution," and "Optimization."[cite: 1]
- **PDF Export**: Generate branded PDF reports for client handovers.[cite: 1]
- **Optimized for Legacy Hardware**: Built specifically with HDD-latency mitigation logic (180s timeouts, SysMain disabling).[cite: 1]

## 🔧 Installation
1. Clone the repo:
   ```bash
   git clone [https://github.com/Martialzii/SOP-Genie.git](https://github.com/Martialzii/SOP-Genie.git)

## Project Version Module

The project-version interface is a framework-neutral Web Component with its styles included in the module. It can be embedded in vanilla HTML or imported by a framework build without a separate stylesheet path:

```html
<script type="module" src="./project-version.js"></script>

<project-version
  project-id="hardware-restoration"
  version="2.4.0"
  build-number="1042"
  dependencies='[{"name":"Runtime","version":"20.0.0"}]'
  grade="A"
  status="Stable"
  updated-date="December 4, 2026"
  updated-by="Marcus Chen"
  notes="Release notes"
></project-version>
```

The semantic version is edited as separate major, minor, and patch values and emitted as `version` (for example, `2.4.0`); the independent build number, dependencies, grade, status, and release notes are editable too. Provide dependencies as a JSON array of `{ "name": "...", "version": "..." }` objects; both fields are required for every entry. Saving dispatches a composed `project-version-change` event whose `detail` contains `projectId`, `version`, `major`, `minor`, `patch`, `buildNumber`, `dependencies`, `grade`, `status`, and `notes`. The host application handles persistence in its own product data model and can update the component's attributes when values change; the module does not depend on local storage or a specific framework.

Grades are selected manually; the component does not calculate or assign a grade. The guide is A (excellent), B (strong), C (satisfactory), D (needs improvement), E (unsatisfactory), and F (incomplete).
