import React, { Component } from 'react'
import project1 from '../assets/project1.png';
import project2 from '../assets/project2.jpg';
import project3 from '../assets/project3.jpg';
import './projects.css'

export default class projects extends Component {
  render() {
    return (
      <div className="projects">
        <h2>Projects</h2>
        <p className="projects-desc">
          Here are some of the projects I have worked on.
        </p>

        <div className="projects-grid">
         
          <div className="project-card">
            <div className="project-image">
              
              <span><img src={project1} alt='project1'/></span>
            </div>
            <h3>Project 1</h3>
            <p>
              Basic calculator made by C# (Window Form). It can calculate addition, substraction, multification, divition.
            </p>
          </div>

          <div className="project-card">
            <div className="project-image">
              <span><img src={project2} alt='project2'/></span>
            </div>
            <h3>Project Two</h3>
            <p>
              First website I did when I was in grade 11 - the first time I learn HTML/CSS. It is the website about Ninjago, all the seasons, characters and overview. It is just HTML/CSS only.
            </p>
          </div>
        
          
          <div className="project-card">
            <div className="project-image">
              <span><img src={project3} alt='project3'/></span>
            </div>
            <h3>Project Three</h3>
            <p>
              Spa website made by group of dual - I and my friend. It is about spa introduction, services and also contact for customers to book appoinments.
            </p>
          </div>
        </div>
      </div>
    )
  }
}
