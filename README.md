# ⭐ PADI Scuba Dive Log System

A portable, web-based dive logging system for recording scuba dive data with PADI Recreational Dive Planner (RDP) decompression calculations.

## Features

✨ **Core Capabilities:**
- 📝 Multi-dive logging form with comprehensive dive parameters
- 🔢 PADI RDP-based pressure group calculations
- ⏱️ Decompression and NDL (No Decompression Limit) calculations
- 📊 Depth profile visualization
- 💾 Persistent local storage
- 🌐 Works offline (HTML + JavaScript)
- 📱 Responsive design

## Project Structure

```
├── dive-log.html                    # Main dive log entry form
├── dive-log.md                      # Markdown template for dive documentation
├── dive_calculator_interface.html   # PADI calculator interface
├── padi_dive_calculator.js          # PADI table calculations engine
├── padi_dive_table_formulas.json    # Reference formulas and algorithms
└── README.md                        # This file
```

## Files Overview

### 1. `dive-log.html`
The main web interface for recording scuba dives. Features:
- Dive information (number, date, location)
- Gas management (pressure, type, mix)
- Depth and bottom time tracking
- Safety stop recording
- Responsive multi-column layout
- Modern dark UI with smooth animations

### 2. `dive_calculator_interface.html`
Integration interface for PADI dive table calculations:
- Depth and bottom time inputs
- Pressure group lookup
- NDL calculations
- Tissue saturation estimates
- Decompression requirements

### 3. `padi_dive_calculator.js`
JavaScript implementation of dive calculations:
- PADI RDP table lookups (simplified recreational)
- Pressure group assignments (A-Z)
- NDL limits by depth
- Tissue compartment modeling (12-compartment model)
- Nitrogen uptake/offgassing calculations
- Support for air, nitrox, and trimix

### 4. `padi_dive_table_formulas.json`
Reference documentation containing:
- Pressure group calculation algorithms
- NDL table formulas
- Tissue compartment halftimes
- Nitrogen uptake factors
- Safety stop calculations
- Multiple dive interval adjustments

## Usage

### Quick Start

1. Open `dive-log.html` in a modern web browser
2. Fill in your dive information (date, location, depth, bottom time, etc.)
3. The form automatically calculates pressure groups and safety recommendations
4. Save your dive log locally

### Using the PADI Calculator

1. Open `dive_calculator_interface.html`
2. Enter your maximum depth and bottom time
3. The calculator displays:
   - Your pressure group
   - No-decompression limit (NDL)
   - Required decompression stops
   - Tissue saturation levels

## Technical Details

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Works offline (no server required)

### Data Storage
- LocalStorage API for dive log persistence
- JSON format for easy export/import
- No external API dependencies

### Calculation Basis
- **RDP Table**: PADI Recreational Dive Planner (simplified for air)
- **Tissue Model**: Standard 12-compartment Bühlmann model
- **Gas Mixes**: Support for air, nitrox, and trimix profiles

## ⚠️ DISCLAIMER

**This application is for educational and recreational planning purposes only.**

- **Always consult official PADI tables** for actual diving operations
- This implementation is a simplified version for reference
- PADI RDP is proprietary — actual PADI materials should be used in the field
- Dive safety depends on proper training, equipment, and experienced dive masters
- Use proper dive computers and tables certified for your jurisdiction
- **Do not rely solely on this tool for dive planning**

## Safety Notes

- Never dive alone
- Always follow your certification level limits
- Use buddy system and proper safety procedures
- Consult dive masters for challenging conditions
- Monitor bottom time and depth carefully
- Perform safety stops on every dive
- Keep detailed records of all dives
- Allow adequate surface intervals between dives

## Development

### Technologies Used
- HTML5
- CSS3 (modern Grid, Flexbox, animations)
- Vanilla JavaScript (no frameworks)
- JSON for data storage

### Calculation References
- PADI Recreational Dive Planner (RDP)
- USN/NOAA decompression tables
- Bühlmann ZHL-16 tissue model
- Standard gas law applications

## Future Enhancements

- [ ] Export dive logs to PDF
- [ ] Cloud sync for dive history
- [ ] Support for metric/imperial unit switching
- [ ] Advanced dive profile graphing
- [ ] Multi-tank gas management
- [ ] Advanced training calculations (deep, nitrox, decompression)
- [ ] Integration with dive computer data
- [ ] Buddy dive pairing and statistics

## License

Educational Use Only - Consult official diving materials for operational use.

## Contributing

This project welcomes improvements and corrections, especially:
- Algorithm accuracy checks
- UI/UX enhancements
- Accessibility improvements
- Documentation clarifications

## References

- PADI Recreational Dive Planner Manual
- USN Air Decompression Tables
- Bühlmann, A. A. "Decompression — Decompression Sickness"
- Various dive physiology and safety standards

---

**Last Updated**: 2026-07-28  
**Version**: 1.0  
**Maintainer**: ylau674
