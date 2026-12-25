# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

We take security vulnerabilities seriously. Please report security issues privately to allow us to investigate and address them before public disclosure.

**Contact:** patbaumgartner@gmail.com

### What to Include

When reporting a vulnerability, please include:

- A clear description of the vulnerability
- Steps to reproduce (if applicable)
- Potential impact
- Any mitigation or workaround you've discovered
- Your contact information for follow-up

### Response Time

We aim to acknowledge security reports within 48 hours and provide a more detailed response within 7 days.

### Disclosure Policy

We ask that you:

- Give us reasonable time to investigate and fix the vulnerability
- Do not publicly disclose the vulnerability until we've had a chance to address it
- Do not access or modify data that is not yours
- Do not perform social engineering, phishing, or physical attacks

### Security Considerations

This application:

- Runs locally on Windows systems only
- Has no external network connections
- Does not collect or transmit personal data
- Uses the Tauri framework with secure-by-default window properties (transparent, always-on-top, non-focusable)
- Does not store persistent user data beyond Tauri's internal store

Thank you for helping keep this project and its users safe!