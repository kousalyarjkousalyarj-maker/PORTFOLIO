# Kousalya R J — Personal Portfolio Website

A modern, fully responsive personal portfolio website built with HTML, CSS and vanilla JavaScript.

## Folder Structure

```
potfolio/
├── index.html          # Main HTML file (all sections)
├── css/
│   └── style.css       # Complete stylesheet
├── js/
│   └── main.js         # All interactivity & animations
├── resume/
│   ├── README.txt      # Instructions for adding resume PDF
│   └── Kousalya_RJ_Resume.pdf  ← Add your PDF here
└── README.md
```

## Sections

| Section        | Description                                   |
|----------------|-----------------------------------------------|
| Home           | Hero with typewriter, avatar and CTA buttons  |
| About          | Bio, info card and strength chips             |
| Skills         | Animated skill cards with progress bars       |
| Education      | Timeline card for B.E. CSE at PESITM          |
| Internship     | Genze EducateWing internship card             |
| Certifications | Simplilearn AI + Genze training certificates  |
| Projects       | 3 placeholder project cards (fill in yours)   |
| Contact        | Info cards + validated contact form           |

## To Do Before Publishing

1. **Resume**: Put `Kousalya_RJ_Resume.pdf` inside the `resume/` folder.
2. **LinkedIn**: Replace `href="#"` with your LinkedIn profile URL in the social icon links.
3. **GitHub**: Replace `href="#"` with your GitHub profile URL in the social icon links.
4. **Projects**: Fill in your project titles, descriptions, tech stacks and GitHub links in `index.html` (the three `.project-card` blocks).
5. **Contact form**: The form currently shows a success message after a simulated delay. To receive emails, connect it to [EmailJS](https://www.emailjs.com/) or [Formspree](https://formspree.io/).

## Customisation

- **Colors**: All theme colors are CSS variables at the top of `css/style.css` under `:root {}`.
- **Typewriter phrases**: Edit the `phrases` array in `js/main.js` (around line 42).
- **More projects**: Duplicate a `.project-card` block in `index.html` and fill in the details.

## How to Open

Open `index.html` directly in any browser — no build step or server needed.

For best results during development, use VS Code with the **Live Server** extension.
