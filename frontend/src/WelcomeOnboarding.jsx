
import { useState } from 'react'
import './WelcomeOnboarding.css'
import onboardingImage from './assets/craftvoy-onboarding.png'

const slides = [0, 1, 2]

export default function WelcomeOnboarding() {
  const [currentSlide, setCurrentSlide] = useState(0)

  function nextSlide() {
    if (currentSlide < 2) {
      setCurrentSlide(currentSlide + 1)
    } else {
      window.location.href = '/login'
    }
  }

  function skipSlides() {
    window.location.href = '/login'
  }

  return (
    <main className="welcome-onboarding">
      <header className="welcome-header">
        <div className="welcome-brand">
          <div className="welcome-logo">C</div>
          <div>
            <h2>CraftVoy School</h2>
            <p>School Management System</p>
          </div>
        </div>

        <button className="skip-button" onClick={skipSlides}>
          Skip
        </button>
      </header>

      <section className="welcome-content">
        <div className="welcome-image-frame">
          <img
            src={onboardingImage}
            alt={`CraftVoy School welcome slide ${currentSlide + 1}`}
            className={`welcome-image image-${currentSlide}`}
          />

          <button
            className="image-next-click"
            onClick={nextSlide}
            aria-label={currentSlide === 2 ? 'Get Started' : 'Next'}
          />
        </div>
      </section>

      <footer className="welcome-footer">
        Powered by <strong>CraftVoy</strong>
      </footer>
    </main>
  )
}
