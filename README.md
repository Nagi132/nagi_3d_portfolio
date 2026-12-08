<div align="center">
  <br />
  <img src="https://github.com/Nagi132/nagi_3d_portfolio/blob/master/public/assets/images/home.jpg" alt="Project Banner">
  <br />
<div>
  <img src="https://img.shields.io/badge/-Next_js-black?style=for-the-badge&logo=next.js&logoColor=white&color=000000" alt="Next.js" />
  <img src="https://img.shields.io/badge/-React_JS-black?style=for-the-badge&logo=react&logoColor=white&color=61DAFB" alt="React.js" />
  <img src="https://img.shields.io/badge/-Three_JS-black?style=for-the-badge&logo=threedotjs&logoColor=white&color=000000" alt="Three.js" />
  <img src="https://img.shields.io/badge/-Tailwind_CSS-black?style=for-the-badge&logo=tailwindcss&logoColor=white&color=06B6D4" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/-Node_js-black?style=for-the-badge&logo=node.js&logoColor=white&color=339933" alt="Node.js" />
</div>


  <h3 align="center">Nagi's 3D Portfolio Project</h3>

  <div align="center">
    An interactive 3D portfolio website showcasing my projects and skills.</br >
    Built this project with the help of <a href="https://www.youtube.com/@javascriptmastery/videos" target="_blank"><b>JavaScript Mastery</b></a>.
  </div>
</div>

## 📋 <a name="table">Table of Contents</a>
1. ⚙️ [Tech Stack](#tech-stack)
2. ✨ [Features](#features)
3. 📦 [Getting Started](#getting-started)

## ⚙️ <a name="tech-stack">Tech Stack</a>
- Next.js
- React.js
- Three.js
- React Three Fiber
- React Three Drei
- Email JS
- Tailwind CSS

## ✨ <a name="features">Features</a>
### Visual and Interactive Elements
* **Interactive 3D Models**: Utilizes Three.js to render engaging 3D models, providing a captivating visual experience.
* **Smooth Animations**: Implements fluid transitions to enhance user experience and ensure a seamless flow.
* **Real-time Interactivity**: Features interactive elements like a bird and dragon that react to user actions, adding a dynamic touch.
* **Music Integration**: Includes optional background music for an immersive experience, enhancing the overall ambiance.

### Technical Capabilities
* **Dynamic Content**: Uses Next.js for server-side rendering, enabling fast and SEO-friendly content loading.
* **Responsive Design**: Fully adaptive layout ensures optimal viewing on all devices, from desktops to smartphones.
* **Stylish UI**: Modern, clean interface designed with Tailwind CSS, offering a visually appealing and user-friendly design.
* **Contact Integration**: Utilizes EmailJS for a functional contact form, making it easy for visitors to get in touch.

### User Experience and Connectivity
* **Social Media Integration**: Provides easy access to professional profiles via prominent icons, encouraging connectivity.
* **Performance Optimization**: Ensures fast load times and smooth navigation throughout the site, providing an efficient user experience.

## 📦 <a name="getting-started">Getting Started</a>

**Prerequisites**

Make sure you have the following installed on your machine:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en)
- [npm](https://www.npmjs.com/) (Node Package Manager)

**Cloning the Repository**

```sh
git clone git@github.com:Nagi132/nagi_3d_portfolio.git
cd nagi_3d_portfolio
```

**Install dependencies**

```sh
npm install
```

**Start the development server**

```sh
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the project.

**✉️ Set Up Environment Variables for EmailJS**

Create a new file named `.env.local` in the root of your project and add the following content:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_emailjs_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_recaptcha_v2_site_key
```
Replace the placeholder values with your actual EmailJS credentials. You can obtain these credentials by signing up on the [EmailJS website](https://www.emailjs.com/).

### Contact form spam protection

The form includes a hidden honeypot, a simultaneous-submit guard, EmailJS headless-browser blocking, and a 60-second browser cooldown. These checks reduce basic automated submissions, but can be bypassed by calling EmailJS directly. Enable template-level CAPTCHA verification to protect the email endpoint:

1. Register a **reCAPTCHA v2 “I'm not a robot” checkbox** key in the [Google reCAPTCHA admin console](https://www.google.com/recaptcha/admin/create) for `nagi-williams.com` (which also covers `www.nagi-williams.com`). Add `localhost` if needed for local testing.
2. Set `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` to the **public site key** in `.env.local` and your deployment environment, then rebuild/redeploy. The widget appears when this variable is set. Without it, the form retains only the basic browser guards.
3. In EmailJS, open template `template_3ej5j3k` → **Settings** → **Enable reCAPTCHA V2 verification**, enter the matching **secret key**, and save. Keep the secret in EmailJS; never put it in a `NEXT_PUBLIC_` variable. Coordinate this with deployment: requiring CAPTCHA before the updated widget is live will block legitimate messages too.
4. In EmailJS's **Domains** allowlist, allow `https://www.nagi-williams.com` and `https://nagi-williams.com`. This is supplementary protection; it does not stop bots visiting the allowed site.

The form sends the token as `g-recaptcha-response` and resets the widget after every send attempt. Once CAPTCHA is configured in both places, confirm an ordinary message works and that EmailJS rejects a request without a valid CAPTCHA token. CAPTCHA verification has not been tested against the live service without the site's keys and dashboard configuration.

References: [EmailJS CAPTCHA setup](https://www.emailjs.com/docs/user-guide/adding-captcha-verification/), [EmailJS SDK options](https://www.emailjs.com/docs/sdk/options/), [EmailJS domain allowlist](https://www.emailjs.com/docs/faq/can-i-add-my-domain-to-allowlist/).



