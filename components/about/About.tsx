export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container-main about-container">
        <span className="eyebrow">07 / About</span>

        <div className="about-layout">
          {/* LEFT — INTRODUCTION */}
          <div className="about-title-block">
            <span className="about-kicker">Built to engineer</span>

            <h2 className="work-title about-title">
              Curious
              <br />
              by default.
            </h2>
          </div>

          {/* RIGHT — DESCRIPTION */}
          <div className="about-copy">
            <p className="about-lead">
              From <span>hardware-level systems</span> to interactive digital
              experiences, I build across the layers — with my focus now firmly
              on <span>software development</span>, from full-stack Java
              applications to <span>AI-driven automation</span>.
            </p>

            <div className="about-details">
              <p>
                My foundation in{" "}
                <span>Electronics and Communication Engineering</span> shaped
                the way I understand technology — how systems connect,
                communicate and work together.
              </p>

              <p>
                That foundation led me deeper into{" "}
                <span>software development</span>, where I&apos;m building with
                Java, React and modern web technologies while exploring AI and
                intelligent automation.
              </p>

              <p>
                I&apos;m interested in the space between disciplines — bringing
                the systems thinking I developed through engineering into
                software that is useful, interactive and thoughtfully built.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
