# <p align="center">**New React Porfolio Website** <a href="https://mysheepportfolio.com"><img src="https://img.shields.io/badge/react-%2361DAFB.svg?style=for-the-badge&logo=react&logoColor=white" alt="react" /></a></p> 


![Screenshot 2024-11-29 111914](https://github.com/user-attachments/assets/d289f368-0370-444a-9fc1-0b7fff65ea07)


## Overview
A personal portfolio website built using React and deployed on AWS with HTTPS security. Translation in Japanese is provided through i18next.

## Technologies Used

**Front-end**:
<p align="center">
  <img src="https://img.shields.io/badge/react-%2361DAFB.svg?style=for-the-badge&logo=react&logoColor=white" alt="react" />
  <img src="https://img.shields.io/badge/i18next-%23E34F26.svg?style=for-the-badge&logo=i18next&logoColor=white" alt="i18next" />
  <img src="https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="javascript" />
  <img src="https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="html5" />
  <img src="https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="tailwind-css" />
</p>

**Deployment**:
<p align="center">
  <img src="https://img.shields.io/badge/Amazon%20S3-%23FF9900.svg?style=for-the-badge&logo=amazon-s3&logoColor=white" alt="aws-s3" />
  <img src="https://img.shields.io/badge/Amazon%20CloudFront-%23232F3E.svg?style=for-the-badge&logo=amazon-cloudfront&logoColor=white" alt="cloudfront" />
  <img src="https://img.shields.io/badge/Amazon%20Route%2053-%23232F3E.svg?style=for-the-badge&logo=amazon-route53&logoColor=white" alt="route53" />
</p>


**Version Control**:
<p align="center">
  <img src="https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white" alt="git" />
  <img src="https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white" alt="github" />
</p>

## Development

Requires Node.js 22.

```bash
npm install
npm run dev      # local dev server
npm test         # unit and component tests (Vitest + Testing Library)
npm run lint     # ESLint
npm run build    # production build in dist/
```

## Project structure

```
src/
  main.jsx          entry: mounts <App /> and loads i18n
  App.jsx           page layout and the active-section state
  index.css         Tailwind theme and custom utilities
  i18n/             i18next setup and locales/en.json, locales/ja.json
  data/             content as plain data: navigation, profile, projects, posts, resume
  components/
    Layout/         icon rail, profile card, language switcher, background
    Common/         pieces shared by several sections (section title, media card)
    About/ Projects/ Blog/ Resume/   one folder per section
  test/setup.js     test environment setup
```

To add a project, post or résumé entry, add it to the matching file in `src/data/` and give it a
title in both locale files. `npm test` fails if a key is missing in either language.
