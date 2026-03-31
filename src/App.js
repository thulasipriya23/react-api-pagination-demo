import React, { useState } from "react";

function App() {

  const data = [
    { id: 1, title: "React Basics", body: "React is used to build user interfaces." },
    { id: 2, title: "Components", body: "Components are reusable parts of UI." },
    { id: 3, title: "State", body: "State is used to store data in React." },
    { id: 4, title: "Props", body: "Props pass data between components." },
    { id: 5, title: "Events", body: "Events handle user actions like clicks." },
    { id: 6, title: "Hooks", body: "Hooks help use state and lifecycle features." },
    { id: 7, title: "Forms", body: "Forms are used to collect user input." },
    { id: 8, title: "Routing", body: "Routing helps move between pages." },
    { id: 9, title: "API Calls", body: "API is used to fetch data from server." },
    { id: 10, title: "Styling", body: "Styling makes UI look better." },
    { id: 11, title: "JSX", body: "JSX allows writing HTML in JavaScript." },
    { id: 12, title: "Virtual DOM", body: "Improves performance in React." },
    { id: 13, title: "useEffect", body: "Handles side effects in components." },
    { id: 14, title: "useState", body: "Manages state in functional components." },
    { id: 15, title: "Conditional UI", body: "Render elements based on conditions." },
    { id: 16, title: "Lists", body: "Display multiple items using map()." },
    { id: 17, title: "Keys", body: "Keys help React identify elements." },
    { id: 18, title: "Forms Handling", body: "Capture user input effectively." },
    { id: 19, title: "Routing Basics", body: "Navigate between pages easily." },
    { id: 20, title: "Deployment", body: "Publish your app online." }
  ];

  const itemsPerPage = 4; // 20 items / 4 = 5 pages
  const [currentPage, setCurrentPage] = useState(1);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = data.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div style={{
      background: "linear-gradient(to right, #eef2f3, #dfe9f3)",
      minHeight: "100vh",
      padding: "20px",
      textAlign: "center"
    }}>

      <h2 style={{
        color: "#2c3e50",
        marginBottom: "20px"
      }}>
        React Pagination Assignment
      </h2>

      {currentItems.map((item, index) => (
        <div key={item.id}
          style={{
            background: "#fff",
            margin: "12px auto",
            padding: "15px",
            width: "60%",
            textAlign: "left",
            borderRadius: "10px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
          }}
        >
          <h4 style={{
            color: "#3498db"
          }}>
            {(currentPage - 1) * itemsPerPage + index + 1}. {item.title}
          </h4>

          <p style={{ color: "#555" }}>
            {item.body}
          </p>
        </div>
      ))}

      {/* Pagination Controls */}
      <div style={{ marginTop: "20px" }}>

        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          style={{
            padding: "8px 15px",
            margin: "5px",
            border: "none",
            borderRadius: "5px",
            background: "#3498db",
            color: "white"
          }}
        >
          Prev
        </button>

        {/* Page Numbers */}
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            style={{
              padding: "8px 12px",
              margin: "5px",
              border: "none",
              borderRadius: "5px",
              background: currentPage === i + 1 ? "#2ecc71" : "#bdc3c7",
              color: "white"
            }}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          style={{
            padding: "8px 15px",
            margin: "5px",
            border: "none",
            borderRadius: "5px",
            background: "#27ae60",
            color: "white"
          }}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default App;
