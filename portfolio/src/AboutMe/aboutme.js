import React, { Component } from 'react'
import './aboutme.css'
export default class aboutme extends Component {
  render() {
    return (
      <div className='aboutme'>
        <h1>Information about Bao Phan</h1>
        <div className='details'>
          <table>
            <tr>
              <td>Full Name</td>
              <td>Hoang Quoc Bao Phan</td>
            </tr>
            <tr>
              <td>Common name</td>
              <td>Bao</td>
            </tr>
            <tr>
              <td>Date Of Birth</td>
              <td>15/04/2006</td>
            </tr>
            <tr>
              <td>Hometown</td>
              <td>Vietnam</td>
            </tr>
            <tr>
              <td>School</td>
              <td>Centennial College</td>
            </tr>
            <tr>
              <td>Program</td>
              <td>Software Engineering Technology</td>
            </tr>
            <tr>
              <td>Skills</td>
              <td>C++, Python(basic), C#, Java, HTML/CSS, Javascript, ReactJS, SQL</td>
            </tr>
            <tr>
              <td>Part-time Job</td>
              <td>Math Tutor</td>
            </tr>
            <tr>
              <td>Hobbies</td>
              <td>Learn coding, play rubik, solve maths problems, jogging, badminton</td>
            </tr>
          </table>
        </div>
        <div className='myResume'>
          <a href='/UPDATE_Hoang Quoc Bao Phan Resume.pdf.pdf' download>My Resume</a>
        </div>
      </div>
    )
  }
}
