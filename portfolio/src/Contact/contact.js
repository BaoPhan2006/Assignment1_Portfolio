import React, { Component } from 'react'
import './contact.css'

export default class contact extends Component {
  render() {
    return (
      <div className="contact">
      <h2>Contact Me</h2>
      <p className="contact-desc">
        Feel free to reach out to me through any of the platforms below.
      </p>

      <div className="contact-list">
        <a
          href="https://www.facebook.com/phan.hoang.quoc.bao.2024/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item"
        >
          Facebook
        </a>

        <a
          href="https://www.instagram.com/puddingtao.3101/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item"
        >
          Instagram
        </a>

        <a
          href="tel:4372348736"
          className="contact-item"
        >
          Phone: 437-234-8736
        </a>

        <a
          href="https://github.com/BaoPhan2006"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/hoang-quoc-bao-phan-50434136b/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item"
        >
          LinkedIn
        </a>
      </div>
    </div>
    )
  }
}
