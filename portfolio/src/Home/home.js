import React, { Component } from 'react'
import './home.css';
import { Link} from 'react-router-dom';

export default class home extends Component {
  render() {
    return (
      <div className='home'>
        <section className='introduction'>
          <h2 className='intro_title'>Some information about myself</h2>
          <p className='intro_paragraph'> Hello, I am Hoang Quoc Bao Phan (Bao Phan). I am a student at Centennial College and I am learning Software Engineering Technology. I have started learning code when I was in grade 8 with C++. I love Maths, solving logical problems on Leetcode and other online websites. Now I am trying to improve myself by learning new skills, new language and creating practical projects.</p>
          </section>
          <section className='aboutme'>
            <h2>About me</h2>
            <p>To see more details about me, please click on the button below:</p>
            <Link to="../AboutMe" ><button>Click to view more...</button></Link>
          </section>
          <section className='projects'>
            <h2>My projects</h2>
            <p>I do not have many projects, but all of them are the proof for my effort while studying</p>
            <Link to="../Projects" ><button>Click to view more...</button></Link>
          </section>
          <section className='services'>
            <h2>My services</h2>
            <p>These are abilities I can do while studying:</p>
            <Link to="../Services" ><button>Click to view more...</button></Link>
          </section>
          <section className='contact'>
            <h2>My contact</h2>
            <p>If you want to see my contact, please click the button</p>
            <Link to="../Contact" ><button>Click to view more...</button></Link>
          </section>
      </div>
    )
  }
}
