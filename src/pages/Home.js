import profilePic from "../assets/profile.jpeg";
import React from "react";

function Home() {
  return (
    <div className="container">
      <img
        src={profilePic}
        alt="Profile"
        className="profile-pic"
      />

      <h1>My Name</h1>

      <h2>Varshitha Reddy</h2>
      <p>
       I am a passionate student with a strong interest in web development, machine learning, and software engineering. I enjoy building user-friendly applications and solving real-world problems using technology. I am constantly exploring new tools and frameworks to improve my skills and stay updated with the latest industry trends.
      </p>

      <h2>Research Interests</h2>
      <p>
        Artificial Intelligence, Deep Learning, Data Science,
        Computer Vision
      </p>

      <h2>Personal Details</h2>
      <p><strong>Phone:</strong> 8919900245</p>
      <p><strong>Email:</strong>varshitha.angel06@gmail.com</p>
      <p><strong>College Email:</strong>Se23umcs063@mahindrauniversity.edu.in</p>

      <h2>Skills</h2>
      <p>C, Java, Python, Machine Learning, SQL</p>
    </div>
  );
}

export default Home;