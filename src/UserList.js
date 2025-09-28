import React, { useEffect, useState } from "react";
import "./UserList.css";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        // Noms modernes arabes
        const arabicNames = [
          "Sara", "Ayoub", "Yasmine", "Adam", "Leila",
          "Omar", "Meryem", "Rachid", "Salma", "Amine"
        ];

        // Emails correspondants
        const arabicEmails = [
          "sara9@gmail.com",
          "ayoub@gmail.com",
          "yasmine@gmail.com",
          "adam@gmail.com",
          "leila@gmail.com",
          "omar@gmail.com",
          "meryem@gmail.com",
          "rachid@gmail.com",
          "salma@gmail.com",
          "amine@gmail.com"
        ];

        // Remplacer noms et emails
        const dataWithArabicInfo = data.map((user, index) => ({
          ...user,
          name: arabicNames[index % arabicNames.length],
          email: arabicEmails[index % arabicEmails.length]
        }));

        setListOfUser(dataWithArabicInfo);
        setLoading(false);
      })
      .catch(err => console.log(err));
  }, []);

  if (loading) return <p className="loading">Loading users...</p>;

  return (
    <div className="user-list-container">
      <h1>Liste des utilisateurs</h1>
      <div className="cards-container">
        {listOfUser.map(user => (
          <div key={user.id} className="user-card">
            <p><strong>Nom :</strong> {user.name}</p>
            <p><strong>Email :</strong> {user.email}</p>
            <p><strong>Téléphone :</strong> {user.phone}</p>
            <p><strong>Société :</strong> {user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
