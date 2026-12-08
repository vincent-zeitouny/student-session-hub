# Ventureos-learning: Student Session Hub

A tutoring website for university students in Lebanon. Students pick a course, an instructor, a date, a time and a session length, and the site prepares a booking request they send to the instructor on WhatsApp.

**Live site:** https://vincent-zeitouny.github.io/student-session-hub/

## Courses

| Subject | Courses |
|---|---|
| Accounting | ACT 210, ACT 220 |
| Finance | FIN 330, FIN 340 |
| Economics | ECO 210, ECO 220 |

## How booking works

1. Choose a course and an instructor (or click one on the page to fill the form).
2. Pick a preferred date and time (Lebanon time, Asia/Beirut). Past dates are blocked.
3. Choose a session length from 00:01 to 10:00.
4. Add the topics you need help with (optional).
5. Click **Continue to WhatsApp**: a pre-written message opens in WhatsApp for you to review and send.

A session is booked only after the instructor confirms availability, format and pricing.

## Run it locally

No install or build step: it is plain HTML, CSS and JavaScript.

```bash
git clone https://github.com/vincent-zeitouny/student-session-hub.git
cd student-session-hub
```

Then open `index.html` in your browser.

## Files

| File | What it does |
|---|---|
| `index.html` | Page content: courses, instructors and the booking form |
| `style.css` | Layout and styling |
| `app.js` | Form checks (date, duration) and the WhatsApp message |

## Built with

HTML5, CSS3 and vanilla JavaScript. No frameworks, no backend, no data stored.

## License

[MIT](LICENSE)
