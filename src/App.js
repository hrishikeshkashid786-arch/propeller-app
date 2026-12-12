
import './App.css';

function App() {
  return (
    <div className="website">

      {/* Navigation */}
      <nav className="navbar">
        <img
          src="https://cdn-ikponof.nitrocdn.com/vGqfYAGlOLDkYkJqZhYIYKEsibdbZnkc/assets/images/optimized/rev-f684a87/www.propelleraero.com/wp-content/uploads/2023/05/footer-logo.svg"
          alt="Propeller Logo"
          className="logo"
        />

        <div className="nav-links">
          <a href="#platform">Platform</a>
          <a href="#solutions">Solutions</a>
          <a href="#products">Products</a>
          <a href="#resources">Resources</a>
        </div>

        <button className="demo-btn">Book a demo</button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="platform">

        <div className="hero-content">
          <p className="eyebrow">
            THE FUTURE OF WORKSITE MANAGEMENT
          </p>

          <h1>
            Your entire worksite.
            <br />
            One powerful
            <br />
            platform.
          </h1>

          <p className="description">
            Bring drone surveys, 3D maps, designs and
            field data together in one place. Measure
            progress, manage projects and make
            smarter decisions.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Explore the platform
            </button>

            <button className="secondary-btn">
              Watch overview →
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85"
            alt="Construction worksite"
          />
        </div>

      </section>

      {/* Next Section */}
      <section className="intro-section" id="solutions">
        <p className="eyebrow">
          ONE PLATFORM. COMPLETE SITE VISIBILITY.
        </p>

        <h2>More than just drone mapping.</h2>

        <p>
          Manage your projects, monitor progress and
          connect your entire team with one platform.
        </p>
      </section>

    </div>
  );
}

export default App;
