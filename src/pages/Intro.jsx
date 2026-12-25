import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  { img: "/images/category1.png", label: "Daily Essentials" },
  { img: "/images/category6.png", label: "Fresh Produce" },
  { img: "/images/category7.png", label: "Beverages & Snacks" },
  { img: "/images/category4.png", label: "Home & Care" },
  { img: "/images/category5.png", label: "Electronics" },
  { img: "/images/category8.png", label: "Stationery" },
  { img: "/images/category3.png", label: "Personal Care" },
  { img: "/images/category2.png", label: "More Local Finds" },
];

const features = [
  {
    icon: "🏪",
    title: "Verified Local Shops",
    desc: "Shop directly from approved neighborhood retailers serving your pincode.",
  },
  {
    icon: "⚡",
    title: "Fast & Simple Ordering",
    desc: "Browse inventory, add to cart, and place orders in just a few clicks.",
  },
  {
    icon: "🔒",
    title: "Session-Secured Accounts",
    desc: "Protected customer, retailer, and admin dashboards with persistent sessions.",
  },
  {
    icon: "📍",
    title: "Pincode-Matched Discovery",
    desc: "Update your delivery address anytime to explore stores around you.",
  },
];

const Intro = () => {
  const navigate = useNavigate();
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* ================= HERO ================= */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "linear-gradient(135deg, #1e1b4b 0%, #4c1d95 48%, #6d28d9 100%)",
        }}
      >
        {/* Decorative ambient video (never blocks readability) */}
        <video
          className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover opacity-25 pe-none"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/videoIntro.mp4" type="video/mp4" />
        </video>

        {/* Subtle gradient scrim for crisp contrast */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100 pe-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.45) 0%, rgba(76,29,149,0.55) 100%)",
          }}
        />

        {/* Top Navbar */}
        <header className="position-relative" style={{ zIndex: 2 }}>
          <div className="container py-3 d-flex align-items-center justify-content-between gap-3">
            <img
              src="/nearmart_logo.png"
              alt="NearMART"
              style={{ height: 42, width: "auto" }}
            />

            <nav className="d-flex align-items-center gap-2 gap-md-3">
              <button
                className="btn btn-link text-white text-decoration-none fw-semibold px-2 d-none d-sm-inline-block"
                onClick={() => aboutRef.current?.scrollIntoView({ behavior: "smooth" })}
              >
                About
              </button>
              <button
                className="btn btn-link text-white text-decoration-none fw-semibold px-2 d-none d-sm-inline-block"
                onClick={() => contactRef.current?.scrollIntoView({ behavior: "smooth" })}
              >
                Contact
              </button>
              <button
                className="btn btn-outline-light btn-sm px-3 py-2 fw-semibold rounded-3"
                onClick={() => navigate("/login")}
              >
                Sign In
              </button>
            </nav>
          </div>
        </header>

        {/* Hero Body */}
        <div
          className="container position-relative py-5"
          style={{ zIndex: 2, minHeight: "70vh", display: "flex", alignItems: "center" }}
        >
          <div className="row align-items-center g-5 w-100 py-4">
            <div className="col-lg-7">
              <span className="badge rounded-pill bg-white bg-opacity-25 text-white px-3 py-2 mb-3 fw-semibold">
                🛍️ Hyperlocal E-Commerce Marketplace
              </span>

              <h1 className="display-4 fw-bold lh-sm mb-3 text-white">
                Shop Smarter from Trusted Local Retailers Near You
              </h1>

              <p className="lead text-white text-opacity-75 mb-4" style={{ maxWidth: 560 }}>
                NearMART connects your neighborhood stores directly to your doorstep.
                Discover local products, compare prices, and support retailers in your
                pincode.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <button
                  className="btn btn-warning btn-lg px-4 py-3 fw-bold rounded-3 text-dark shadow"
                  onClick={() => navigate("/home")}
                >
                  Get Started
                </button>
                <button
                  className="btn btn-outline-light btn-lg px-4 py-3 fw-semibold rounded-3"
                  onClick={() => navigate("/signup")}
                >
                  Register
                </button>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="row g-3">
                {[
                  { label: "Local Stores", value: "Verified" },
                  { label: "Discovery", value: "By Pincode" },
                  { label: "Dashboards", value: "3 Roles" },
                  { label: "Ordering", value: "Seamless" },
                ].map((stat) => (
                  <div className="col-6" key={stat.label}>
                    <div
                      className="rounded-4 p-4 text-center h-100 border border-white border-opacity-25"
                      style={{
                        background: "rgba(255,255,255,0.12)",
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      <div className="fs-4 fw-bold text-white mb-1">{stat.value}</div>
                      <div className="small text-white text-opacity-75">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="container py-5 my-2">
        <div className="text-center mb-5">
          <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2 fw-semibold mb-2">
            Explore Marketplace
          </span>
          <h2 className="fw-bold display-6 text-dark mb-2">Our Categories</h2>
          <p className="text-secondary mb-0">
            Everything you need from neighborhood shops, organized in one place.
          </p>
        </div>

        <div className="row g-3 g-md-4">
          {categories.map((cat) => (
            <div className="col-6 col-md-4 col-lg-3" key={cat.label}>
              <div
                className="card h-100 border-0 shadow-sm rounded-4 text-center p-3 transition hover:-translate-y-1 hover:shadow-md cursor-pointer"
                onClick={() => navigate("/home")}
              >
                <div
                  className="bg-light rounded-3 d-flex align-items-center justify-content-center p-3 mb-3"
                  style={{ height: 140 }}
                >
                  <img
                    src={cat.img}
                    alt={cat.label}
                    className="img-fluid"
                    style={{ maxHeight: "100%", objectFit: "contain" }}
                  />
                </div>
                <h3 className="h6 fw-bold text-dark mb-0">{cat.label}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section ref={aboutRef} className="bg-white border-top border-bottom py-5">
        <div className="container py-2">
          <div className="row align-items-center g-4 mb-5">
            <div className="col-lg-6">
              <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2 fw-semibold mb-2">
                About Us
              </span>
              <h2 className="fw-bold display-6 text-dark mb-3">
                Empowering Local Retail with Modern Technology
              </h2>
              <p className="text-secondary fs-5 mb-0">
                Welcome to <strong>NearMART</strong>, your trusted destination for
                convenient local online shopping. Our mission is to give neighborhood
                retailers a seamless digital storefront while offering customers fast,
                transparent discovery and ordering.
              </p>
            </div>

            <div className="col-lg-6">
              <div className="row g-3">
                {features.map((f) => (
                  <div className="col-sm-6" key={f.title}>
                    <div className="card border h-100 rounded-4 p-3 shadow-sm">
                      <div className="fs-3 mb-2">{f.icon}</div>
                      <h3 className="h6 fw-bold text-dark mb-1">{f.title}</h3>
                      <p className="small text-secondary mb-0">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT / FOOTER ================= */}
      <footer ref={contactRef} className="bg-dark text-white py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <img
                src="/nearmart_logo.png"
                alt="NearMART"
                style={{ height: 36 }}
                className="mb-3"
              />
              <p className="text-white-50 mb-0" style={{ maxWidth: 420 }}>
                Connecting local retailers with nearby customers for a faster, simpler
                shopping experience.
              </p>
            </div>

            <div className="col-md-6 text-md-end">
              <div className="d-flex flex-wrap justify-content-md-end gap-2 mb-3">
                <button
                  className="btn btn-light btn-sm fw-semibold px-3"
                  onClick={() => navigate("/home")}
                >
                  Browse Store
                </button>
                <button
                  className="btn btn-outline-light btn-sm fw-semibold px-3"
                  onClick={() => navigate("/login")}
                >
                  Sign In
                </button>
                <button
                  className="btn btn-warning btn-sm fw-semibold px-3 text-dark"
                  onClick={() => navigate("/signup")}
                >
                  Become a Seller
                </button>
              </div>
              <small className="text-white-50">
                © {new Date().getFullYear()} NearMART. All rights reserved.
              </small>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Intro;
