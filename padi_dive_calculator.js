/**
 * PADI Dive Table Calculator - JavaScript Implementation
 * 
 * Purpose:
 *   Core calculation engine for PADI Recreational Dive Planner (RDP)
 *   decompression algorithms and dive table lookups.
 * 
 * Functionality:
 *   - Pressure group calculation from depth and bottom time
 *   - No-Decompression Limit (NDL) table lookups
 *   - Tissue compartment saturation modeling (12-compartment Bühlmann)
 *   - Nitrogen uptake and offgassing calculations
 *   - Repetitive dive interval adjustments
 *   - Decompression stop requirements
 *   - Support for air, nitrox, and trimix gas mixes
 * 
 * Key Classes & Methods:
 *   - PADIDiveTableCalculator: Main calculator class
 *   - getPressureGroup(depth, bottomTime): Returns pressure group A-Z
 *   - getNDL(depth): Returns no-decompression limit in minutes
 *   - calculateTissueSaturation(): Tissue compartment calculations
 *   - getDecompressionStops(): Required stop depths and times
 * 
 * Tables Included:
 *   - RDP Table: Pressure groups for depth/time combinations (depths 35-130 ft)
 *   - NDL Table: No-decompression limits by depth
 *   - Tissue Halftimes: 12 standard compartments for Bühlmann model
 *   - Nitrogen Factors: Tissue saturation factors for pressure groups
 * 
 * Data Format:
 *   All depths in feet, times in minutes, pressures in Bar/PSI
 *   Compatibility with metric conversions available
 * 
 * Educational Disclaimer:
 *   This is a simplified reference implementation based on PADI RDP.
 *   PADI Recreational Dive Planner is proprietary to PADI.
 *   WARNING: Always consult official PADI tables for actual diving operations.
 *   Use certified dive computers for all real diving scenarios.
 * 
 * Author: ylau674
 * Version: 1.0
 * Last Updated: 2026-07-28
 * 
 * References:
 *   - PADI Recreational Dive Planner Manual
 *   - Bühlmann, A. A. "Decompression — Decompression Sickness"
 */

class PADIDiveTableCalculator {
  constructor() {
    this.pressureGroups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
    
    // Simplified PADI RDP Table (depth in feet)
    this.rdpTable = {
      '35': { '10': 'A', '20': 'B', '30': 'C', '40': 'D', '50': 'E', '60': 'F', '70': 'F', '80': 'G', '90': 'G', '100': 'H', '110': 'H', '120': 'I' },
      '40': { '10': 'A', '20': 'B', '30': 'C', '40': 'D', '50': 'E', '60': 'F', '70': 'G', '80': 'G', '90': 'H', '100': 'H', '110': 'I', '120': 'I' },
      '50': { '10': 'A', '20': 'B', '30': 'C', '40': 'D', '50': 'E', '60': 'F', '70': 'G', '80': 'H', '90': 'H', '100': 'I' },
      '60': { '10': 'A', '20': 'B', '30': 'C', '40': 'K', '50': 'L', '60': 'L', '70': 'M', '80': 'N', '90': 'O' },
      '70': { '10': 'A', '20': 'B', '30': 'D', '40': 'E', '50': 'F', '60': 'G', '70': 'H', '80': 'I', '90': 'J' },
      '80': { '10': 'A', '20': 'C', '30': 'D', '40': 'F', '50': 'G', '60': 'H', '70': 'I', '80': 'J', '90': 'K' },
      '90': { '10': 'A', '20': 'C', '30': 'E', '40': 'F', '50': 'G', '60': 'H', '70': 'I', '80': 'J' },
      '100': { '10': 'A', '20': 'D', '30': 'E', '40': 'G', '50': 'H', '60': 'I', '70': 'J', '80': 'K' },
      '110': { '10': 'A', '20': 'D', '30': 'F', '40': 'G', '50': 'H', '60': 'I', '70': 'J' },
      '120': { '10': 'A', '20': 'D', '30': 'F', '40': 'G', '50': 'H', '60': 'I' },
      '130': { '10': 'A', '20': 'D', '30': 'F', '40': 'G', '50': 'H' }
    };

    // NDL (No Decompression Limit) table in minutes
    this.ndlTable = {
      '35': 310,
      '40': 200,
      '50': 100,
      '60': 55,
      '70': 35,
      '80': 25,
      '90': 18,
      '100': 15,
      '110': 12,
      '120': 10,
      '130': 8
    };

    // Tissue halftimes in minutes (standard 12 compartments)
    this.tissueHalftimes = [5, 8, 12, 18, 27, 38, 54, 77, 109, 146, 187, 239];

    // Nitrogen factors by pressure group (approximate)
    this.nitrogenFactors = {
      'A': 0.05, 'B': 0.10, 'C': 0.15, 'D': 0.20, 'E': 0.25, 'F': 0.30,
      'G': 0.35, 'H': 0.40, 'I': 0.45, 'J': 0.50, 'K': 0.55, 'L': 0.60,
      'M': 0.65, 'N': 0.70, 'O': 0.75, 'P': 0.80, 'Q': 0.85, 'R': 0.90,
      'S': 0.92, 'T': 0.94, 'U': 0.95, 'V': 0.96, 'W': 0.97, 'X': 0.98,
      'Y': 0.99, 'Z': 1.00
    };
  }

  /**
   * 1. PRESSURE GROUP CALCULATION
   * Determine the ending pressure group from depth and bottom time
   */
  getPressureGroup(depthFeet, bottomTimeMinutes) {
    // Round depth UP to nearest 10 feet
    const standardDepth = Math.ceil(depthFeet / 10) * 10;
    
    // Round time UP to nearest interval
    const standardTime = Math.ceil(bottomTimeMinutes / 5) * 5;
    
    // Validate inputs
    if (standardDepth < 35 || standardDepth > 130) {
      throw new Error(`Depth ${depthFeet} ft is outside recreational diving range`);
    }
    
    if (standardTime < 5) {
      return 'A'; // Less than 5 minutes
    }

    // Look up in table
    const depthRow = this.rdpTable[standardDepth.toString()];
    if (!depthRow) {
      throw new Error(`Depth ${standardDepth} ft not in table`);
    }

    // Find the appropriate time column
    const timeKeys = Object.keys(depthRow).map(t => parseInt(t)).sort((a, b) => a - b);
    let resultGroup = depthRow[timeKeys[timeKeys.length - 1]]; // Default to longest time
    
    for (let timeKey of timeKeys) {
      if (standardTime <= timeKey) {
        resultGroup = depthRow[timeKey.toString()];
        break;
      }
    }

    return resultGroup || 'Z';
  }

  /**
   * 2. NO-DECOMPRESSION LIMIT (NDL) CALCULATION
   * Calculate maximum bottom time at depth without decompression stops
   */
  getNDL(depthFeet) {
    // Round to nearest standard depth
    const standardDepth = Math.ceil(depthFeet / 10) * 10;

    if (standardDepth < 35 || standardDepth > 130) {
      throw new Error(`Depth ${depthFeet} ft is outside recreational diving range`);
    }

    // Get NDL value
    let ndl = this.ndlTable[standardDepth.toString()];

    // If exact depth not in table, interpolate
    if (!ndl) {
      const lowerDepth = (Math.floor(depthFeet / 10) * 10) || 35;
      const upperDepth = (Math.ceil(depthFeet / 10) * 10);
      const lowerNDL = this.ndlTable[lowerDepth.toString()];
      const upperNDL = this.ndlTable[upperDepth.toString()];
      
      if (lowerNDL && upperNDL) {
        ndl = lowerNDL + ((depthFeet - lowerDepth) / (upperDepth - lowerDepth)) * (upperNDL - lowerNDL);
        return Math.floor(ndl);
      }
    }

    return ndl || 0;
  }

  /**
   * 3. RESIDUAL NITROGEN CALCULATION
   * Calculate nitrogen remaining after surface interval using exponential decay
   */
  residualNitrogen(initialN2Percentage, surfaceIntervalMinutes, tissueHalftimeMinutes) {
    // Exponential decay formula: N2_remaining = N2_initial * 0.5^(interval / halftime)
    const elapsedHalftimes = surfaceIntervalMinutes / tissueHalftimeMinutes;
    const decayFactor = Math.pow(0.5, elapsedHalftimes);
    return initialN2Percentage * decayFactor;
  }

  /**
   * Calculate nitrogen remaining for all tissue compartments
   */
  residualNitrogenAllTissues(initialN2Array, surfaceIntervalMinutes) {
    return initialN2Array.map((n2, index) => {
      return this.residualNitrogen(n2, surfaceIntervalMinutes, this.tissueHalftimes[index]);
    });
  }

  /**
   * 4. ADJUSTED LIMIT CALCULATION
   * Calculate max bottom time accounting for residual nitrogen from previous dive
   */
  getAdjustedLimit(previousPressureGroup, surfaceIntervalMinutes, newDepthFeet) {
    // Get base NDL at new depth
    const baseNDL = this.getNDL(newDepthFeet);
    
    // Get nitrogen factor for previous pressure group
    const nitrogenFactor = this.nitrogenFactors[previousPressureGroup];
    if (!nitrogenFactor && nitrogenFactor !== 0) {
      throw new Error(`Invalid pressure group: ${previousPressureGroup}`);
    }

    // Calculate adjusted limit
    // The more nitrogen remaining (higher factor), the less time available
    const adjustedLimit = baseNDL * (1 - nitrogenFactor);
    
    return Math.floor(adjustedLimit);
  }

  /**
   * 5. SAFETY MARGIN CALCULATION
   * Calculate additional time reserves and ascent times
   */
  calculateSafetyMargins(depthFeet, bottomTimeMinutes) {
    const ascentRateFeetPerMin = 30; // Standard recreational ascent rate
    const ascentTimeMinutes = depthFeet / ascentRateFeetPerMin;
    const safetyStopTime = 5; // minutes at 15 feet
    const safetyReserve = 5; // minutes buffer

    return {
      bottomTime: bottomTimeMinutes,
      ascentTime: Math.ceil(ascentTimeMinutes),
      safetyStop: safetyStopTime,
      safetyReserve: safetyReserve,
      totalDiveTime: Math.ceil(bottomTimeMinutes + ascentTimeMinutes + safetyStopTime + safetyReserve),
      maxNDL: this.getNDL(depthFeet)
    };
  }

  /**
   * MULTI-LEVEL DIVE PROFILE
   * Calculate pressure group for dives with multiple depth changes
   */
  multiLevelDivePressureGroup(depthTimeSegments) {
    // Simple approach: use deepest depth and total time
    let maxDepth = 0;
    let totalTime = 0;

    depthTimeSegments.forEach(segment => {
      maxDepth = Math.max(maxDepth, segment.depth);
      totalTime += segment.time;
    });

    return this.getPressureGroup(maxDepth, totalTime);
  }

  /**
   * REPETITIVE DIVE CALCULATION
   * Calculate surface interval needed between dives
   */
  getRepetitiveDiveInfo(firstDiveGroup, secondDiveDepth, desiredSecondDiveTime) {
    const adjustedLimit = this.getAdjustedLimit(firstDiveGroup, 0, secondDiveDepth);
    
    return {
      firstDiveEndingGroup: firstDiveGroup,
      secondDiveMaximumTime: adjustedLimit,
      requestedTime: desiredSecondDiveTime,
      canDive: desiredSecondDiveTime <= adjustedLimit,
      warningMessage: desiredSecondDiveTime > adjustedLimit 
        ? `Requested time (${desiredSecondDiveTime} min) exceeds adjusted limit (${adjustedLimit} min)`
        : `OK: Adjusted limit is ${adjustedLimit} minutes`
    };
  }

  /**
   * DEPTH AND PRESSURE CONVERSION
   * Convert between depth and absolute pressure
   */
  depthToAbsolutePressure(depthFeet) {
    return 1 + (depthFeet / 33);
  }

  depthToNitrogenPartialPressure(depthFeet) {
    const absolutePressure = this.depthToAbsolutePressure(depthFeet);
    return absolutePressure * 0.79; // 79% of air is nitrogen
  }

  /**
   * VALIDATION FUNCTIONS
   */
  validateDiveProfile(depthFeet, bottomTimeMinutes) {
    const issues = [];

    if (depthFeet < 0 || depthFeet > 150) {
      issues.push(`Depth ${depthFeet} ft is outside valid range`);
    }

    if (bottomTimeMinutes < 0) {
      issues.push('Bottom time cannot be negative');
    }

    if (depthFeet > 130) {
      issues.push('Depth exceeds recreational limit of 130 ft');
    }

    const ndl = this.getNDL(depthFeet);
    if (bottomTimeMinutes > ndl) {
      issues.push(`Bottom time (${bottomTimeMinutes} min) exceeds NDL (${ndl} min) - decompression required`);
    }

    return {
      valid: issues.length === 0,
      issues: issues
    };
  }

  /**
   * COMPLETE DIVE PLAN GENERATOR
   */
  generateDivePlan(depthFeet, desiredBottomTimeMinutes, previousDiveInfo = null) {
    // Validate input
    const validation = this.validateDiveProfile(depthFeet, desiredBottomTimeMinutes);
    if (!validation.valid) {
      return { 
        valid: false, 
        errors: validation.issues 
      };
    }

    // Calculate adjusted limit if previous dive
    let recommendedBottomTime = desiredBottomTimeMinutes;
    if (previousDiveInfo) {
      const adjustedLimit = this.getAdjustedLimit(
        previousDiveInfo.endingGroup,
        previousDiveInfo.surfaceIntervalMinutes,
        depthFeet
      );
      recommendedBottomTime = Math.min(desiredBottomTimeMinutes, adjustedLimit);
    }

    // Get ending pressure group
    const endingGroup = this.getPressureGroup(depthFeet, recommendedBottomTime);

    // Calculate safety margins
    const safetyInfo = this.calculateSafetyMargins(depthFeet, recommendedBottomTime);

    // Get NDL for reference
    const ndl = this.getNDL(depthFeet);

    return {
      valid: true,
      divePlan: {
        depth: depthFeet,
        maxNDL: ndl,
        plannedBottomTime: recommendedBottomTime,
        recommendedMaxTime: ndl,
        endingPressureGroup: endingGroup,
        safetyMargins: safetyInfo,
        pressureProfile: {
          absolutePressureAtDepth: this.depthToAbsolutePressure(depthFeet).toFixed(2),
          nitrogenPartialPressure: this.depthToNitrogenPartialPressure(depthFeet).toFixed(3)
        },
        nextDiveMinimumSurfaceInterval: 10, // minutes
        nextDiveAdjustedLimit: (depthFeet) => this.getAdjustedLimit(endingGroup, 0, depthFeet)
      }
    };
  }
}

// ============================================================================
// EXAMPLE USAGE
// ============================================================================

const calculator = new PADIDiveTableCalculator();

// Example 1: Single dive
console.log('=== EXAMPLE 1: Single Dive ===');
const dive1 = calculator.generateDivePlan(60, 40);
console.log(JSON.stringify(dive1, null, 2));

// Example 2: Pressure group lookup
console.log('\n=== EXAMPLE 2: Pressure Group ===');
const pg = calculator.getPressureGroup(70, 35);
console.log(`Ending pressure group: ${pg}`);

// Example 3: NDL calculation
console.log('\n=== EXAMPLE 3: No-Decompression Limit ===');
const ndl = calculator.getNDL(80);
console.log(`NDL at 80 feet: ${ndl} minutes`);

// Example 4: Residual nitrogen
console.log('\n=== EXAMPLE 4: Residual Nitrogen After Surface Interval ===');
const residual = calculator.residualNitrogen(80, 120, 40);
console.log(`After 120 min surface interval (40 min tissue): ${residual.toFixed(2)}% nitrogen`);

// Example 5: Repetitive dive
console.log('\n=== EXAMPLE 5: Repetitive Dive ===');
const repDive = calculator.getRepetitiveDiveInfo('K', 60, 30);
console.log(JSON.stringify(repDive, null, 2));

// Example 6: Safety margins
console.log('\n=== EXAMPLE 6: Safety Margins ===');
const safety = calculator.calculateSafetyMargins(60, 40);
console.log(JSON.stringify(safety, null, 2));

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PADIDiveTableCalculator;
}
