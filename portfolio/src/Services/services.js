import React, { Component } from 'react'

export default class services extends Component {
  render() {
    return (
      <div className="services">
      <h2>Services</h2>
      <p className="services_desc">
        Here are some services I can provide as a Software Engineering student.
      </p>

      <div className="services_list">
        <div className="service_card">
          <h3>Front-End Development</h3>
          <p>
            Building simple and responsive websites using HTML, CSS,
            JavaScript, and basic React.
          </p>
        </div>

        <div className="service_card">
          <h3>Web Application Development</h3>
          <p>
            Creating small web applications and portfolio websites
            for learning and academic purposes.
          </p>
        </div>

        <div className="service_card">
          <h3>Database & SQL Basics</h3>
          <p>
            Designing simple databases and writing basic SQL queries
            using MySQL.
          </p>
        </div>

        <div className="service_card">
          <h3>Bug Fixing & Debugging</h3>
          <p>
            Fixing layout issues and basic JavaScript or React bugs.
          </p>
        </div>
      </div>
    </div>
    )
  }
}
