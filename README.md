# PDF Sentence Navigator

## Overview

PDF Sentence Navigator is a Chrome Extension built with **Manifest V3** that allows navigation through the text of a PDF document using keyboard shortcuts.

The extension uses **Mozilla PDF.js** to read PDF files locally in the browser. No document data is sent to external servers.

---

## Features

- Open PDF documents in Chrome.
- Extract text from PDF files using PDF.js.
- Read text from all pages.
- Display PDF content page by page.
- Navigate through the extracted text using the **Tab** key.
- Highlight the currently selected text.
- Process PDF files completely on the client side.

---

## Technologies

- JavaScript
- Chrome Extension Manifest V3
- Mozilla PDF.js

---

## Project Structure

```
pdfExtension/
│
├── manifest.json
├── popup/
│   ├── popup.html
│   └── popup.js
│
├── viewer/
│   ├── viewer.html
│   ├── viewer.js
│   └── pdfjs/
│       ├── pdf.mjs
│       └── pdf.worker.mjs
│
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
│
└── README.md
```

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/pdf-sentence-navigator.git
```

or download the project as a ZIP file.

2. Open Google Chrome.

3. Go to:

```
chrome://extensions
```

4. Enable **Developer mode**.

5. Click **Load unpacked**.

6. Select the project folder.

The extension is now installed.

---

## How to Use

1. Open any PDF document in Google Chrome.
2. Click the extension icon.
3. Click **Open PDF**.
4. The custom PDF viewer will open.
5. Press the **Tab** key to navigate through the extracted text.
6. The active text will be highlighted.

---

## Current Functionality

- ✔ Chrome Extension (Manifest V3)
- ✔ Local PDF processing
- ✔ PDF.js integration
- ✔ Text extraction
- ✔ Multi-page PDF support
- ✔ Keyboard navigation using Tab
- ✔ Active text highlighting

---

## Future Improvements

- Navigate between complete sentences instead of words.
- Support **Shift + Tab** for backward navigation.
- Highlight text directly on the rendered PDF.
- Improve sentence detection.
- Preserve PDF layout more accurately.

---

## Privacy

This extension works entirely in the browser.

- No PDF data is uploaded.
- No external API is used.
- No user information is collected.
