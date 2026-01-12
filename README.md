# Random Password Generator

A secure, cryptographically strong password generator built with Node.js. This command-line tool allows you to generate random passwords with customizable options for length and character types.

## Features

- **Cryptographically Secure**: Uses Node.js's built-in `crypto.randomBytes()` for generating secure random numbers
- **Customizable Length**: Generate passwords of any length (minimum 4 characters)
- **Flexible Character Sets**: Include or exclude uppercase letters, lowercase letters, numbers, and special characters
- **Command-Line Interface**: Easy-to-use CLI with intuitive options
- **Modular Design**: Functions can be imported and used programmatically
- **Cross-Platform**: Works on Windows, macOS, and Linux

## Installation

### Prerequisites

- Node.js (v12.0.0 or higher)
- npm (comes with Node.js)

### Clone or Download

```bash
# Clone the repository
git clone <repository-url>
cd untitled

# Or download and extract the ZIP file, then navigate to the directory
```

### Install Dependencies

This project uses only Node.js built-in modules, so no external dependencies are required. However, if you want to set up the project structure:

```bash
npm install
```

## Usage

### Basic Usage

Generate a password with default settings (12 characters, all character types):

```bash
node passwordGenerator.js
```

### Command-Line Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--length <number>` | `-l` | Set password length (minimum: 4) | 12 |
| `--uppercase` | `-u` | Include uppercase letters | true |
| `--lowercase` | `-L` | Include lowercase letters | true |
| `--numbers` | `-n` | Include numbers | true |
| `--special` | `-s` | Include special characters | true |
| `--no-uppercase` | - | Exclude uppercase letters | - |
| `--no-lowercase` | - | Exclude lowercase letters | - |
| `--no-numbers` | - | Exclude numbers | - |
| `--no-special` | - | Exclude special characters | - |
| `--help` | `-h` | Display help message | - |

### Examples

#### Generate a 16-character password

```bash
node passwordGenerator.js -l 16
```

#### Generate a password without special characters

```bash
node passwordGenerator.js --no-special
```

#### Generate a password with only letters (uppercase and lowercase)

```bash
node passwordGenerator.js --no-numbers --no-special
```

#### Generate a 20-character password with numbers and special characters only

```bash
node passwordGenerator.js -l 20 --no-uppercase --no-lowercase
```

#### Generate a simple 8-character password with letters only

```bash
node passwordGenerator.js -l 8 --no-numbers --no-special
```

#### Display help message

```bash
node passwordGenerator.js --help
```

### Programmatic Usage

You can also use the password generator functions in your own Node.js projects:

```javascript
const { generatePassword, buildCharacterPool, CHAR_SETS } = require('./passwordGenerator');

// Build a custom character pool
const charPool = CHAR_SETS.uppercase + CHAR_SETS.lowercase + CHAR_SETS.numbers;

// Generate a password
const password = generatePassword(16, charPool);
console.log(password);
```

## Security Notes

### Cryptographic Security

This password generator uses **cryptographically secure random number generation** through Node.js's built-in `crypto.randomBytes()` method. This ensures:

- **High Entropy**: Each character is selected using random bytes from the operating system's cryptographically secure pseudo-random number generator (CSPRNG)
- **Unpredictability**: The generated passwords are statistically random and cannot be predicted
- **Industry Standard**: Uses the same cryptographic primitives as TLS/SSL encryption

### Best Practices

- **Minimum Length**: We recommend using passwords of at least 12 characters for general use, and 16+ characters for sensitive accounts
- **Character Diversity**: Including all character types (uppercase, lowercase, numbers, and special characters) significantly increases password strength
- **Unique Passwords**: Generate a unique password for each account or service
- **Secure Storage**: Always store generated passwords in a reputable password manager
- **No Logging**: This tool does not log or store any generated passwords

### Special Characters

The tool includes the following special characters:

```
! @ # $ % ^ & * ( ) _ + - = [ ] { } | ; : , . < > ?
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.

## Acknowledgments

- Built with Node.js and its built-in `crypto` module
- Inspired by the need for simple, secure password generation tools
