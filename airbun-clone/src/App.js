import { useState } from "react";
import Navbar from "./components/Navbar";
import SectionRow from "./components/SectionRow";
import places from "./data/places";

function App() {
  const [savedCount, setSavedCount] = useState(0);

  const handleLikeChange = (liked) => {
    setSavedCount((prev) => (liked ? prev + 1 : prev - 1));
  };

  return (
    <>
      <Navbar savedCount={savedCount} />

      <SectionRow
        title="Popular homes in North Goa"
        places={places.slice(0, 10)}
        onLike={handleLikeChange}
      />

      <SectionRow
        title="Available next month in South Goa"
        places={places.slice(10, 20)}
        onLike={handleLikeChange}
      />
    </>
  );
}

export default App;
