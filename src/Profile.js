import React, { useState } from "react";

const Profile = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleReconnect = () => {
    setIsLoggedIn(true);
    alert("Utilisateur reconnecté !");
  };

  return (
    <div>
      <h2>Profil</h2>
      <p>Status : {isLoggedIn ? "Connecté" : "Déconnecté"}</p>
      {!isLoggedIn && (
        <button onClick={handleReconnect}>Reconnecter</button>
      )}
    </div>
  );
};

export default Profile;
