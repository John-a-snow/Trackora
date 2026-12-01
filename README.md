<p align="center">
  <img src="public/images/hackrail.png" alt="HackRail" width="320">
</p>

<h1 align="center>TRACKORA</h1>

<p align="center">
    A simple webpage to explore Indian Trains, their routes and journeys.
    </p>

<p align="center">   
<img src="https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black" alt="React">   
<img src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite">   
<img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">   
<img src="https://img.shields.io/badge/MapLibre-396CB2?style=flat&logo=maplibre&logoColor=white" alt="MapLibre">
<img src="https://img.shields.io/badge/Lucide_Icons-F56565?style=flat" alt="Lucide Icons"> </p>


# About Trackora 
 
**A simple web page for users to explore Indian Trains and understand where they travel.**

**Instead of going through different pages to find basic train information, Trackora brings train search, journey details and explore routes at mulitple places** 

**You can search for a train, explore it timetable, stops and get a visual idea of its route on a map.**

Live: [Here](https://trackora-chi.vercel.app/)

Demo link [here](https://drive.google.com/file/d/1S1btxF-5UigVdlMEHpmKKJWQsLejt5Pa/view?usp=sharing)

# What you Can Do
 
* Search for trains using their numbers or name.
* Explore train routes and important stops.
* View train routes, timings and journey inforamtion of routes.

# How it Works

**Basic Workflow**

```text
Open Trackora
     ↓
Search for a Train
     ↓
Select a Train
     ↓
Explore Journey Details
     ↓
View Its Route on the Map
```

# Tech Stack Used

**Fronted**

* React
* Vite
* Tailwind CSS
* CSS

**Map**

* MapLibre GL

**DataSet**

* JavaScript-based train and station dataset

# Project Structure

```

Trackora/
│
├── public/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── TrackagoHero.jsx
│   │   ├── TrainSearch.jsx
│   │   ├── TrainDetails.jsx
│   │   └── TrainExplorer.jsx
│   │
│   ├── data/
│   │   └── trains.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

# Run It Locally

 Clone the repository
```
git clone https://github.com/John-a-snow/Trackora.git
```

Open the project folder
```
cd Trackora
```

Install dependencies
```
npm install
```

Start the development server
```
npm run dev
```

The application will be available at:
```
http://localhost:3000
```

# About Dataset

The dataset Used in this project is locally stored in the trains.js file for displaying the live information. It is not connected to any railway tracking service.
So i have just used the dataset directly for third party information site

# Built By 

- [@Arushv](https://github.com/John-a-snow)