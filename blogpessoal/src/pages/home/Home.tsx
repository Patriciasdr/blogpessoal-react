import fotoTricia from "../../assets/img/fotoprofissionaltricia.jpeg";
import React from "react";

function Home() {
  return (
    <>

      <div
        style={{
          backgroundColor: "#052228",
          display: "flex",
          justifyContent: "center"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            color: "white",
            width: "100%",
            maxWidth: "1280px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              alignItems: "center",
              justifyContent: "center",
              paddingTop: "1rem",
              paddingBottom: "1rem"
            }}
          >
            <h2
              style={{
                fontSize: "3rem",
                fontWeight: "bold"
              }}
            >
              Seja Bem Vindo(a)!
            </h2>

            <p
              style={{
                fontSize: "1.25rem"
              }}
            >
              Expresse aqui seus pensamentos e opiniões
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                gap: "1rem"
              }}
            >
              <div
                style={{
                  borderRadius: "0.5rem",
                  color: "white",
                  border: "2px solid white",
                  padding: "0.5rem 1rem"
                }}
              >
                Nova Postagem
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center"
            }}
          >
            <img
  src={fotoTricia}
  alt="Foto profissional da Trícia"
  style={{
    width: "66%",
    borderRadius: "50%", 
    border: "3px solid #025b2e",
    boxShadow: "0 0 18px rgba(0, 255, 127, 0.4)"
  }}
/>

          </div>
        </div>
      </div>
    </>
  )
}

export default Home
