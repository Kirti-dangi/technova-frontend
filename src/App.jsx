import { useEffect, useState, useRef } from "react";
import axios from "axios";

function App() {

  const [products, setProducts] = useState([]);

  const homeRef = useRef(null);
  const productRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    axios
      .get(https://technova-backend-u5um.onrender.com/api/products/)
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div
      style={{
        background: "#020617",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial"
      }}
    >

      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 50px",
          background: "#0f172a",
          position: "sticky",
          top: "0",
          zIndex: "1000"
        }}
      >

        <h1
          style={{
            color: "#22d3ee",
            fontSize: "35px",
            cursor: "pointer"
          }}
          onClick={() => scrollToSection(homeRef)}
        >
          TechNova
        </h1>

        <div
          style={{
            display: "flex",
            gap: "30px"
          }}
        >

          <button
            onClick={() => scrollToSection(homeRef)}
            style={navButton}
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection(productRef)}
            style={navButton}
          >
            Products
          </button>

          <button
            onClick={() => scrollToSection(contactRef)}
            style={navButton}
          >
            Contact
          </button>

        </div>

      </nav>

      {/* Hero */}
      <div
        ref={homeRef}
        style={{
          textAlign: "center",
          padding: "100px 20px"
        }}
      >

        <h1
          style={{
            fontSize: "65px",
            color: "#22d3ee"
          }}
        >
          Modern E-Commerce Store
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            fontSize: "22px",
            maxWidth: "900px",
            margin: "auto",
            lineHeight: "40px"
          }}
        >
          Full Stack Django + React E-Commerce Website
          with live APIs, beautiful UI/UX and responsive design.
        </p>

        <button
          onClick={() => scrollToSection(productRef)}
          style={{
            marginTop: "40px",
            background: "#22d3ee",
            border: "none",
            padding: "18px 40px",
            borderRadius: "12px",
            fontSize: "20px",
            cursor: "pointer"
          }}
        >
          Explore Products
        </button>

      </div>

      {/* Products */}
      <div
        ref={productRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          padding: "50px"
        }}
      >

        {products.map((product) => (

          <div
            key={product.id}
            style={{
              background: "#0f172a",
              borderRadius: "25px",
              overflow: "hidden",
              boxShadow: "0 0 20px rgba(0,0,0,0.5)"
            }}
          >

            <img
              src={product.image}
              alt={product.title}
              style={{
                width: "100%",
                height: "260px",
                objectFit: "cover"
              }}
            />

            <div style={{ padding: "25px" }}>

              <h2
                style={{
                  color: "#22d3ee",
                  fontSize: "30px"
                }}
              >
                {product.title}
              </h2>

              <p
                style={{
                  color: "#cbd5e1",
                  lineHeight: "30px"
                }}
              >
                {product.description}
              </p>

              <h3
                style={{
                  marginTop: "20px",
                  fontSize: "28px"
                }}
              >
                ₹ {product.price}
              </h3>

              <button
                onClick={() =>
                  alert(`${product.title} added to cart`)
                }
                style={{
                  marginTop: "20px",
                  background: "#22d3ee",
                  border: "none",
                  padding: "15px 30px",
                  borderRadius: "12px",
                  fontSize: "18px",
                  cursor: "pointer"
                }}
              >
                Buy Now
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Contact */}
      <div
        ref={contactRef}
        style={{
          textAlign: "center",
          padding: "100px 20px",
          background: "#0f172a"
        }}
      >

        <h1
          style={{
            color: "#22d3ee",
            fontSize: "50px"
          }}
        >
          Contact Us
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            fontSize: "22px"
          }}
        >
          Email: technova@gmail.com
        </p>

        <p
          style={{
            color: "#cbd5e1",
            fontSize: "22px"
          }}
        >
          Phone: +91 9876543210
        </p>

      </div>

    </div>
  );
}

const navButton = {
  background: "transparent",
  border: "none",
  color: "white",
  fontSize: "18px",
  cursor: "pointer"
};

export default App;