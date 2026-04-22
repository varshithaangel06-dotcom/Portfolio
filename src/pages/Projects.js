import React from "react";

function Projects() {
  return (
    <div className="container">
      <h1>My Projects</h1>

      <div className="project-card ">
        <h2>Project 1: Word Counter </h2>
        <p>Developed a Word Counter using OOP and Java concepts. 
           Improved logical thinking by designing counting algorithms.</p>
        <a
          href="https://github.com/yourusername/project1"
          target="_blank"
          rel="noreferrer"
        >
          GitHub Link
        </a>
      </div>

      <div className="project-card">
        <h2>Project 2: Json based web application </h2>
        <p>Utilized JSON format for data storage and data exchange between client and server. Gained practical knowledge of handling APIs and parsing JSON data. </p>
        <a
          href="https://github.com/yourusername/project2"
          target="_blank"
          rel="noreferrer"
        >
          GitHub Link
        </a>
      </div>
    </div>
  );
}

export default Projects;