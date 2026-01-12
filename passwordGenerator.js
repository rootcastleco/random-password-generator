#!/usr/bin/env node

/**
 * Random Password Generator
 * A Node.js command-line tool for generating secure random passwords
 * 
 * Usage:
 *   node passwordGenerator.js [options]
 * 
 * Options:
 *   -l, --length <number>    Password length (default: 12)
 *   -u, --uppercase           Include uppercase letters (default: true)
 *   -L, --lowercase           Include lowercase letters (default: true)
 *   -n, --numbers             Include numbers (default: true)
 *   -s, --special             Include special characters (default: true)
 *   -h, --help                Display this help message
 */

const { randomBytes } = require('crypto');

// Character sets for password generation
const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  special: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

/**
 * Parse command-line arguments
 * @returns {Object} Parsed options object
 */
function parseArguments() {
  const args = process.argv.slice(2);
  const options = {
    length: 12,
    uppercase: true,
    lowercase: true,
    numbers: true,
    special: true,
    help: false
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    // Check for help flag
    if (arg === '--help' || arg === '-h') {
      options.help = true;
      return options;
    }
    
    // Parse length option
    if (arg === '--length' || arg === '-l') {
      const length = parseInt(args[i + 1], 10);
      if (isNaN(length) || length < 4) {
        console.error('Error: Length must be a number greater than or equal to 4');
        process.exit(1);
      }
      options.length = length;
      i++; // Skip next argument
      continue;
    }
    
    // Parse boolean flags
    if (arg === '--uppercase' || arg === '-u') {
      options.uppercase = true;
      continue;
    }
    if (arg === '--lowercase' || arg === '-L') {
      options.lowercase = true;
      continue;
    }
    if (arg === '--numbers' || arg === '-n') {
      options.numbers = true;
      continue;
    }
    if (arg === '--special' || arg === '-s') {
      options.special = true;
      continue;
    }
    
    // Parse exclusion flags (e.g., --no-uppercase)
    if (arg.startsWith('--no-')) {
      const option = arg.slice(5);
      if (option === 'uppercase') options.uppercase = false;
      if (option === 'lowercase') options.lowercase = false;
      if (option === 'numbers') options.numbers = false;
      if (option === 'special') options.special = false;
      continue;
    }
    
    // Unknown argument
    console.error(`Error: Unknown option '${arg}'`);
    console.error('Use --help for usage information');
    process.exit(1);
  }

  return options;
}

/**
 * Build the character pool based on selected options
 * @param {Object} options - Configuration options
 * @returns {string} Combined character set
 */
function buildCharacterPool(options) {
  let pool = '';
  
  if (options.uppercase) pool += CHAR_SETS.uppercase;
  if (options.lowercase) pool += CHAR_SETS.lowercase;
  if (options.numbers) pool += CHAR_SETS.numbers;
  if (options.special) pool += CHAR_SETS.special;
  
  if (pool === '') {
    console.error('Error: At least one character type must be selected');
    console.error('Use --help for usage information');
    process.exit(1);
  }
  
  return pool;
}

/**
 * Generate a cryptographically secure random password
 * @param {number} length - Desired password length
 * @param {string} charPool - Character pool to draw from
 * @returns {string} Generated password
 */
function generatePassword(length, charPool) {
  let password = '';
  const poolLength = charPool.length;
  
  // Use crypto.randomBytes for cryptographically secure random numbers
  const randomValues = randomBytes(length);
  
  for (let i = 0; i < length; i++) {
    // Use random byte to select character from pool
    const randomIndex = randomValues[i] % poolLength;
    password += charPool[randomIndex];
  }
  
  return password;
}

/**
 * Display help message with usage instructions
 */
function displayHelp() {
  console.log(`
Random Password Generator
========================

Generate secure random passwords with customizable options.

Usage:
  node passwordGenerator.js [options]

Options:
  -l, --length <number>    Set password length (minimum: 4, default: 12)
  -u, --uppercase          Include uppercase letters (default: true)
  -L, --lowercase          Include lowercase letters (default: true)
  -n, --numbers            Include numbers (default: true)
  -s, --special            Include special characters (default: true)
  --no-uppercase           Exclude uppercase letters
  --no-lowercase           Exclude lowercase letters
  --no-numbers             Exclude numbers
  --no-special             Exclude special characters
  -h, --help               Display this help message

Examples:
  # Generate a 12-character password with all character types (default)
  node passwordGenerator.js

  # Generate a 16-character password
  node passwordGenerator.js -l 16

  # Generate a password without special characters
  node passwordGenerator.js --no-special

  # Generate a password with only letters (uppercase and lowercase)
  node passwordGenerator.js --no-numbers --no-special

  # Generate a 20-character password with numbers and special characters only
  node passwordGenerator.js -l 20 --no-uppercase --no-lowercase

Notes:
  - Uses cryptographically secure random number generation
  - Minimum password length is 4 characters
  - At least one character type must be selected
  - Special characters include: !@#$%^&*()_+-=[]{}|;:,.<>?
`);
}

/**
 * Main function to orchestrate password generation
 */
function main() {
  // Parse command-line arguments
  const options = parseArguments();
  
  // Display help if requested
  if (options.help) {
    displayHelp();
    process.exit(0);
  }
  
  // Build character pool based on options
  const charPool = buildCharacterPool(options);
  
  // Generate password
  const password = generatePassword(options.length, charPool);
  
  // Display result
  console.log(`Generated Password (${options.length} characters):`);
  console.log(password);
}

// Execute main function if this file is run directly
if (require.main === module) {
  main();
}

// Export functions for testing or module usage
module.exports = {
  generatePassword,
  buildCharacterPool,
  parseArguments,
  CHAR_SETS
};
