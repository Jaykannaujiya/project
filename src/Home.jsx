import './Home.css'
import profilepic from './assets/profilepic.jpg'

function Home() {
  return (
    <div className="home">

     
      <section className="hero">
        <div className="hero-left">
          <h1>Jay Kannaujiya </h1>
          <p>
            Intro text: Currently I am pursuing MCA from kashi institute of technology and 
            I have done my BCA from Microtek college of management and
             I have also a working on a project online ticket booking website
          </p>
          <button className="cta-btn">Let's get started &gt;</button>
        </div>

        <div className="hero-right">
          <div className="avatar">
            <img src={profilepic} alt="Profile" />
          </div>
        </div>
      </section>


      <section className="brands">
        <p className="brands-label">Worked with</p>
        <div className="brands-list">
          <div className="brand-card">ClickUp</div>
          <div className="brand-card">Dropbox</div>
          <div className="brand-card">Paychex</div>
          <div className="brand-card">Elastic</div>
          <div className="brand-card">Stripe</div>
        </div>
      </section>

    </div>
  )
}

export default Home;