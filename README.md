# 📬 Contact Form with JavaScript Validation

> **Task 6 — ElevateLabs Web Development Internship**
> Build a contact form with client-side validation for name, email, and message.

---

## 📸 Preview

A luxury dark-themed contact form with animated background blobs, smooth field validation, character counter, and a success screen.

---

## 🚀 Features

| Feature | Details |
|---|---|
| **3 input fields** | Full Name, Email Address, Subject, Message |
| **Regex email validation** | Pattern: `/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/` |
| **Non-empty checks** | All fields required with specific error messages |
| **Inline error messages** | Show/hide below each field with smooth animation |
| **Real-time feedback** | Re-validates on input after first blur |
| **Character counter** | Live count for message (500 char limit) with color warnings |
| **Success screen** | Animated confirmation after valid submit |
| **Form reset** | "Send Another" button clears and resets everything |
| **Loading state** | Simulated async delay (1.5s) with spinner on submit button |
| **Accessibility** | `aria-required`, `aria-describedby`, `role="alert"`, focus management |
| **Shake animation** | Invalid fields shake to draw attention |
| **No dependencies** | Pure HTML, CSS, JavaScript — zero libraries |

---

## 📁 Project Structure

```
contact-form-project/
│
├── index.html          ← Main HTML page
├── css/
│   └── style.css       ← All styles (variables, layout, animations, states)
├── js/
│   └── validate.js     ← Validation logic (rules, DOM manipulation, events)
└── README.md           ← This file
```

---

## 🛠 How to Run

1. Clone or download this repository
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari)
3. No build step or server required — it's 100% static

```bash
# Or use a local dev server (optional)
npx serve .
# or
python -m http.server 8000
```

---

## 🔍 Validation Rules

| Field | Rules |
|---|---|
| **Full Name** | Required · min 2 chars · no special chars `< > { } [ ]` |
| **Email** | Required · must match email regex |
| **Subject** | Required · min 3 chars |
| **Message** | Required · min 10 chars · max 500 chars |

---

## 💡 Key Concepts Used

- **Form Elements** — `<input>`, `<textarea>`, `<label>`, `<button>`
- **Event Handling** — `submit`, `blur`, `input`, `keydown`, `click`
- **`event.preventDefault()`** — Stops default form submission
- **DOM Manipulation** — `classList.add/remove`, `textContent`, `hidden`
- **Regex** — `/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/`
- **ARIA attributes** — Screen-reader friendly error announcements
- **CSS custom properties** — Consistent theming across all states
- **CSS animations** — Entrance, shake, success pop animations

---

## 📚 Interview Q&A (Quick Reference)

**1. How to validate form inputs in JavaScript?**
Access input values with `document.getElementById('id').value`, check conditions, then show/hide error messages by updating DOM elements.

**2. What is `event.preventDefault()`?**
Stops the browser's default behavior — for forms, this prevents the page from reloading/navigating on submit, letting JavaScript handle it instead.

**3. How to check email format with regex?**
```js
const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
EMAIL_REGEX.test(emailValue); // returns true/false
```

**4. Difference between client-side and server-side validation?**
Client-side runs in the browser (fast feedback, but can be bypassed). Server-side runs on the server (secure, authoritative). Both should be used together.

**5. How to show error messages dynamically?**
Use `element.textContent = 'Error...'` and toggle CSS classes (`.is-error`) to reveal/animate messages under each field.

**6. What is form submission?**
The event triggered when the user submits a form. Can be caught with `form.addEventListener('submit', fn)`.

**7. How to improve form accessibility?**
Use `<label>` with `for`, `aria-required="true"`, `aria-describedby` pointing to error elements, `role="alert"` on error containers, and proper focus management.

**8. How to handle form reset?**
Call `form.reset()` to clear all inputs, then manually clear error states and update any custom UI like character counters.

**9. Common security issues with forms?**
XSS (unsanitized input displayed as HTML), CSRF (cross-site request forgery), SQL injection (server-side), and brute-force attacks. Always sanitize/escape on the server.

**10. HTML5 built-in validation vs JS validation?**
HTML5 (`required`, `type="email"`, `pattern`) is quick and automatic but limited in customization. JS validation offers full control over messages, styling, timing, and logic.

---

## 👨‍💻 Author - Rethika

Built for ElevateLabs Web Development Internship — Task 6
