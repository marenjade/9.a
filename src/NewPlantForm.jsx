import { useState } from "react";

function NewPlantForm({ addPlant }) {
  const [name, setName] = useState("");
  const [nickname, setNickname] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [rarity, setRarity] = useState("");
  const [image, setImage] = useState("");
  const [have, setHave] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    let filledRequiredFields = 0;

    if (name.trim() !== "") filledRequiredFields++;
    if (nickname.trim() !== "") filledRequiredFields++;
    if (difficulty.trim() !== "") filledRequiredFields++;
    if (rarity.trim() !== "") filledRequiredFields++;

    if (filledRequiredFields < 2) {
      alert("Please fill in at least 2 form fields.");
      return;
    }

    const newPlant = {
      name: name || "Unnamed Plant",
      nickname: nickname || "No nickname",
      difficulty: difficulty || "Unknown",
      rarity: rarity || "Unknown",
      image: image || "https://via.placeholder.com/200",
      have: have,
    };

    addPlant(newPlant);

    setName("");
    setNickname("");
    setDifficulty("");
    setRarity("");
    setImage("");
    setHave(false);
  }

  return (
    <form onSubmit={handleSubmit} className="plant-form"
    style={{
      backgroundColor: have ? "#cad6c5" : "#e8c1ce",
    }}>
      <input
        type="text"
        placeholder="Plant name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Nickname"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
      />

      <input
        type="text"
        placeholder="Difficulty"
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      />

      <input
        type="text"
        placeholder="Rarity"
        value={rarity}
        onChange={(e) => setRarity(e.target.value)}
      />

      <input
        type="text"
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={have}
          onChange={(e) => setHave(e.target.checked)}
        />
        I own this plant
      </label>

      <button type="submit">Add Plant</button>
    </form>
  );
}

export default NewPlantForm;