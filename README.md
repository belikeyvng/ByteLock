# ByteLock

A modern desktop XOR file encryptor built with Electron and a native C encryption engine.

---

## Features

- Password-based XOR file encryption
- Native C encryption engine
- Modern Electron desktop interface
- Drag & Drop support
- Automatic file metadata detection
- Light & Dark themes
- Password visibility toggle
- Custom output folder selection
- Progress indicator
- Toast notifications
- About dialog
- Minimal black and white interface

---

## Screenshots

<img width="1769" height="981" alt="Screenshot 2026-07-27 112339" src="https://github.com/user-attachments/assets/866f9ce0-11d7-4ad0-bd60-23ed6062f0e8" />
<img width="218" height="46" alt="Screenshot 2026-07-21 165319" src="https://github.com/user-attachments/assets/14297eff-1908-4d8d-b0e0-76415f3dd30f" />
<img width="1771" height="911" alt="Screenshot 2026-07-27 112443" src="https://github.com/user-attachments/assets/61a0fe27-3972-4f4f-a6a3-bda720406cc6" />
<img width="1919" height="1001" alt="Screenshot 2026-07-27 112359" src="https://github.com/user-attachments/assets/b0721c2f-7cbb-4b5e-8b08-8ad594beb2de" />


---

## Tech Stack

- Electron
- Node.js
- C
- HTML
- CSS
- JavaScript

---

## Project Structure

```text
ByteLock/
│
├── assets/
│   └── icon.ico
│
├── c_engine/
│   ├── crypto.c
│   ├── main.c
│   └── ByteLock.exe
│
├── renderer/
│   ├── styles/
│   ├── components/
│   ├── index.html
│   └── renderer.js
│
├── services/
│   └── crypt.js
│
├── main.js
├── preload.js
├── package.json
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ByteLock.git
```

Navigate into the project

```bash
cd ByteLock
```

Install dependencies

```bash
npm install
```

Run the application

```bash
npm start
```

---

## Building

Create the Windows installer

```bash
npm run dist
```

The packaged application will be generated inside the `release` directory.

---

## Encryption

ByteLock currently uses a password-derived XOR encryption engine written in C.

The native encryption engine is separated from the Electron frontend, making it easy to replace with stronger encryption algorithms in future releases without changing the user interface.

---

## Roadmap

### Version 1.0.0

- Native C encryption engine
- Electron desktop application
- Light and Dark themes
- Drag & Drop support
- Toast notifications
- About dialog

### Planned

- AES encryption
- Batch encryption
- Password strength indicator
- Secure file deletion
- File integrity verification
- Automatic updates

---

## License

Released under the MIT License.

---

## Author

Jesse Emmanuel

Designed and developed by PressPlaii.

---

**ByteLock**

*2026 v.0.0.1*
