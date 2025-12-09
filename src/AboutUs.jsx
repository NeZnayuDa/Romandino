import "./About.css";
import dd from './s.jpg'
import ddd from './d.png'

export default function AboutUs() {
  return (
    <section className="about">
      <div className="about-header">
        <h2>
          All <span>About Us</span>
        </h2>
        <p>Some of the interiors that we provide for you</p>
      </div>

      <div className="about-content">
        {dd}
        <div className="about-big">
          <img src={ddd} alt="" />
          <div className="about-arrows">
            <button>&lt;</button>
            <button>&gt;</button>
          </div>
        </div>
        <div className="about-right">
          <div className="about-card">
            <img src={ddd} />
            <div>
              <h4>Living Room</h4>
              <p>
                You can combine your ideas with our ideas and arrange your
                living room.
              </p>
              <a href="#">Read More →</a>
            </div>
          </div>

          <div className="about-card">
            <img src={ddd} />
            <div>
              <h4>Bedroom</h4>
              <p>
                Unleash your creativity to make not only comfortable but also a
                pleasant place.
              </p>
              <a href="#">Read More →</a>
            </div>
          </div>

          <div className="about-card">
            <img src={ddd} />
            <div>
              <h4>Office</h4>
              <p>
                The home office design ideas featured here are maximized for
                efficiency.
              </p>
              <a href="#">Read More →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
