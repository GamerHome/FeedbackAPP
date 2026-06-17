"use client";
import { useState, useEffect } from "react";


export default function Home() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [data, setData] = useState([]);
  const [errors, setErrors] = useState("");



  const checkId = async () => {
    const userId = localStorage.getItem("userId");
    console.log("USER ID:", userId);

    if (!userId) {
      window.alert("The user is not logged in, Sign in first!");
      window.location.href = "/login";
    }
    else {
      window.alert("You are logged in!");
    }
  };
  

  const fetchData = async () => {
    const userId = localStorage.getItem("userId");

    const res = await fetch(`/api/users?userId=${userId}`);
    const data = await res.json();
    console.log(data);
    setData(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async () => {
    const userId = localStorage.getItem("userId");
    

    const res = await fetch(`/api/users?userId=${userId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", },
      body: JSON.stringify({name, message, userId}),
    });
    console.log("userID:", userId);
    const data = await res.json();
    console.log(data.error);
    setErrors(data.error);
    
    fetchData();
  }

    const handleLogout = () => {
      const userId = localStorage.getItem("userId");
      localStorage.removeItem("userId");
      if (!userId){
        window.alert("You don't have account!");
      }
      location.reload();
      
    }

 

  return (<>
  <button className="logout-btn2" onClick={handleLogout}>Logout</button>
    
    <div className="main-container">
      <button onClick={checkId} className="check-btn">Check</button>
      <div className="form-container">
      <h1 className="title">Feedb<span className="spn1">a</span>ck</h1>
      <input
      placeholder="Name"
      onChange={(e) => setName(e.target.value)}
      
      />
      <input
      placeholder="Message"
      onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={handleSubmit} className="submit-btn">Send</button>
      
      </div>


      <div className="second-container">
        <a href="/login" className="error3">{errors}</a>
      {data.map((item) => (
        <div key={item._id} className="recent-container">
          <h3 className="recent-title"><span className="spn2">Name: </span> {item.name}</h3>
          <p className="recent-msg"><span className="spn3">Message: </span> {item.message}</p>
          <button className="recent-dltbtn" onClick={async () => {
            const userId = localStorage.getItem("userId");
            await fetch("/api/users", {
              method: "DELETE",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id: item._id, userId }),
            } );
            fetchData();
          }}>
            Delete
            </button>
        </div>
      ))}
      </div>


    </div>
    </>
  );
}