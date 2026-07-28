# Project File Manifest

## Repository Structure & File Descriptions

This document provides a comprehensive overview of all files in the PADI Scuba Dive Log System repository, including their purpose, functionality, and usage.

---

## Core Application Files

### 1. **dive-log.html**
**Type:** HTML5 Web Application  
**Purpose:** Main user interface for recording scuba dive logs

**Functionality:**
- Multi-dive logging form with comprehensive data entry fields
- Real-time form validation and data persistence
- Responsive dark-mode UI (mobile/tablet/desktop)
- LocalStorage integration for saving dive records
- Export capabilities (JSON/CSV)

**Key Sections:**
- Dive information (number, date, location)
- Equipment details (tank size, type, PSI/Bar readings)
- Depth tracking (max depth, bottom time, safety stops)
- Environmental data (water type, visibility, conditions)
- Buddy and instructor information
- Post-dive notes and observations

**Technologies:**
- HTML5 semantic structure
- CSS3 Grid/Flexbox with modern animations
- Vanilla JavaScript (no frameworks)
- LocalStorage API for persistence

**Usage:**
Open in a modern web browser and fill out dive information. Data is automatically saved to browser storage. Can export records for backup or sharing.

---

### 2. **dive_calculator_interface.html**
**Type:** HTML5 Web Application  
**Purpose:** PADI Recreational Dive Planner calculation interface

**Functionality:**
- Depth and bottom time input forms
- Real-time pressure group calculation
- No-Decompression Limit (NDL) lookup
- Decompression stop recommendations
- Tissue saturation visualization
- Repetitive dive interval calculations
- Gas mix adjustments (air, nitrox, trimix)

**Key Sections:**
- Single dive calculator
- Repetitive dive table
- Gas mix selector
- Result display with safety recommendations
- Educational explanations for each calculation

**Integration:**
- Uses `padi_dive_calculator.js` for all calculations
- Styled with modern dark theme
- Responsive layout with form validation

**Usage:**
Enter your dive parameters (depth, bottom time, gas type) and the calculator instantly displays pressure group, NDL, and required decompression stops.

**Safety Note:**
For educational and planning purposes only. Always use official PADI tables and certified dive computers for actual diving.

---

### 3. **padi_dive_calculator.js**
**Type:** JavaScript ES6 Class Library  
**Purpose:** Core calculation engine for PADI RDP decompression algorithms

**Main Class:** `PADIDiveTableCalculator`

**Key Methods:**
- `getPressureGroup(depth, bottomTime)` - Returns pressure group A-Z
- `getNDL(depth)` - Returns no-decompression limit in minutes
- `calculateTissueSaturation(depth, time, compartment)` - Tissue modeling
- `getDecompressionStops(depth, bottomTime, currentPG)` - Stop requirements
- `getRepetitiveDiveGroup(pgFromDive, surfaceInterval)` - Multi-dive calculations
- `calculateResidualtNitrogen(pg, surfaceInterval)` - Nitrogen retention

**Data Structures:**
- RDP Pressure Group Tables (35-130 feet)
- NDL Lookup Tables
- 12-Compartment Tissue Halftimes
- Nitrogen Saturation Factors (A-Z)

**Algorithms:**
- Simplified PADI RDP for recreational air
- Bühlmann 12-compartment tissue model
- Linear interpolation for non-standard depths
- Proportional nitrogen calculations

**Supported Gas Mixes:**
- Air (21% O₂)
- Nitrox (32-40% O₂ range)
- Trimix (custom O₂/N₂/He blends)

**Input Format:**
- Depth: feet or meters (converted internally)
- Time: minutes
- Pressure: bar or PSI
- Temperature: Celsius or Fahrenheit

**Output Format:**
- Pressure groups: A-Z
- Times: minutes
- Depths: feet or meters
- Pressures: bar or PSI

**Dependencies:**
None (pure JavaScript, no external libraries)

---

### 4. **padi_dive_table_formulas.json**
**Type:** JSON Reference Data  
**Purpose:** Mathematical formulas and lookup tables for dive calculations

**Contents:**
- Pressure group calculation algorithms with pseudocode
- NDL table formulas and interpolation methods
- Tissue compartment saturation models
- Nitrogen uptake/offgassing factors
- Repetitive dive interval adjustment formulas
- Decompression stop calculation methods
- Gas mix correction factors
- Safety stop requirements
- Depth/pressure conversion formulas

**Structure:**
Each calculation section includes:
- Description of the algorithm
- JavaScript implementation examples
- Pseudocode walkthrough
- Real-world examples with expected results
- Edge cases and error handling

**Usage:**
Reference documentation for developers implementing or validating calculations. Can be used to verify algorithm accuracy against official PADI tables.

**Data Format:**
- All depths in feet (conversions documented)
- All times in minutes
- All pressures in bar/atmosphere
- All percentages as decimals (0.0-1.0)

---

## Documentation Files

### 5. **README.md**
**Type:** Markdown Documentation  
**Purpose:** Comprehensive project overview and user guide

**Sections:**
- Project description and features
- File structure overview
- Detailed file descriptions
- Usage instructions (quick start)
- Technical details (browsers, storage, calculations)
- Safety disclaimers and warnings
- Development information
- Future enhancement roadmap
- References and citations

**Audience:**
- End users (quick start guide)
- Developers (technical overview)
- Divers (safety and usage notes)

---

### 6. **dive-log.md**
**Type:** Markdown Template  
**Purpose:** Template for structured dive log documentation

**Contents:**
- Dive information fields (with blank entries)
- Gas and pressure data table
- Depth and bottom time measurements
- ASCII depth profile visualization
- Safety stop information
- Decompression details
- Environmental conditions checklist
- Buddy/instructor information
- Post-dive notes sections

**Usage:**
Use as a template when creating markdown-formatted dive logs. Can be exported from the HTML form or edited manually for detailed documentation.

---

### 7. **LICENSE**
**Type:** Text/License Document  
**Purpose:** Defines usage rights and liability disclaimers

**Contents:**
- Educational use license terms
- PADI proprietary notice
- Liability disclaimers
- Safety responsibility warnings
- Usage restrictions

**Key Points:**
- Educational and recreational purposes only
- Not for commercial diving operations
- Simplified reference implementation
- User assumes all responsibility for dive safety

---

### 8. **MANIFEST.md** (This File)
**Type:** Markdown Documentation  
**Purpose:** Comprehensive file directory and purpose reference

**Contents:**
- Overview of all repository files
- Descriptions of functionality
- Usage instructions
- Technical specifications
- File relationships and dependencies

---

## Configuration Files

### 9. **.gitignore**
**Type:** Git Configuration  
**Purpose:** Specifies files and folders to exclude from version control

**Exclusions:**
- IDE files (.vscode, .idea)
- OS artifacts (.DS_Store, Thumbs.db)
- Build outputs (node_modules, dist, build)
- Environment variables (.env files)
- Log files (*.log, logs/)

---

## File Relationships & Data Flow

```
┌─────────────────────────────────────────────────────────┐
│  User Interface Layer                                    │
├──────────────────┬──────────────────────────────────────┤
│ dive-log.html    │  dive_calculator_interface.html       │
│ (Dive logging)   │  (PADI calculations)                 │
└────────┬─────────┴──────────────┬───────────────────────┘
         │                        │
         └────────────┬───────────┘
                      │
         ┌────────────▼──────────────┐
         │  Application Logic Layer  │
         ├──────────────────────────┤
         │ padi_dive_calculator.js  │
         │ (Calculation engine)     │
         └────────────┬─────────────┘
                      │
         ┌────────────▼──────────────────────────┐
         │  Reference Data Layer                │
         ├───────────────────────────────────────┤
         │ padi_dive_table_formulas.json         │
         │ (Algorithms & lookup tables)          │
         └───────────────────────────────────────┘
```

**Data Flow:**
1. User inputs dive data in `dive-log.html` or `dive_calculator_interface.html`
2. JavaScript handlers call methods from `padi_dive_calculator.js`
3. Calculator references `padi_dive_table_formulas.json` for algorithms
4. Results displayed back to user in real-time
5. Data persisted to LocalStorage or exported to files

---

## Version Control Strategy

### Branch Structure
- **main** - Stable production version
- **develop** - Development branch (when applicable)
- **feature/** - Feature branches for new capabilities

### Commit Convention
Each commit should reference the file(s) modified and include:
- File name or area changed
- Specific functionality added/fixed
- Any breaking changes or dependencies

Example:
```
feat(dive-log.html): Add export to PDF functionality
fix(padi_dive_calculator.js): Correct NDL table values for 70ft
docs(README.md): Update installation instructions
```

---

## Dependencies & Requirements

### Browser Requirements
- Modern browser with JavaScript ES6+ support
- LocalStorage API
- Flexbox and CSS Grid support
- Modern DOM APIs

**Tested On:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### No External Dependencies
- Pure HTML5, CSS3, JavaScript
- No frameworks (React, Vue, Angular, etc.)
- No package managers or build tools
- Works completely offline

---

## Usage Scenarios

### Scenario 1: Recording a Single Dive
1. Open `dive-log.html`
2. Fill in dive information (location, date, depth, time)
3. Enter gas details (tank size, PSI/Bar)
4. Add environmental notes
5. Submit form to save to LocalStorage

### Scenario 2: Planning a Dive
1. Open `dive_calculator_interface.html`
2. Enter planned depth and bottom time
3. Select gas mix (air, nitrox, etc.)
4. View pressure group, NDL, and stop recommendations
5. Print results or export for planning

### Scenario 3: Multi-Dive Session
1. Log first dive in `dive-log.html`
2. Note the pressure group
3. Wait for surface interval
4. In `dive_calculator_interface.html`, select previous pressure group
5. Enter new dive parameters
6. View adjusted NDL and repetitive dive information
7. Log second dive with reference to first dive

### Scenario 4: Training/Educational Use
1. Open either calculator interface
2. Experiment with different depths/times
3. Observe pressure group changes
4. Study algorithm explanations in `padi_dive_table_formulas.json`
5. Compare results with official PADI tables

---

## Future Enhancements

Potential additions to the project:

- [ ] Mobile app wrapper (PWA)
- [ ] Cloud backup and synchronization
- [ ] Dive statistics and history analytics
- [ ] Integration with dive computer data imports
- [ ] Advanced gas planning tools
- [ ] Printed logbook generation (PDF export)
- [ ] Buddy pairing and dive group management
- [ ] Training level-specific calculations
- [ ] Water temperature and altitude corrections
- [ ] Multi-language support

---

## Support & Contribution

For issues, suggestions, or contributions, please refer to the repository's GitHub issues and pull request guidelines.

**Repository:** [ylau674/padi-scuba-dive-log](https://github.com/ylau674/padi-scuba-dive-log)

---

**Last Updated:** 2026-07-28  
**Version:** 1.0  
**Maintainer:** ylau674
