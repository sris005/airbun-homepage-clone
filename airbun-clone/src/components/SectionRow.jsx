import ListingCard from "./ListingCard";

function SectionRow({ title, places, onLike }) {
  return (
    <div style={{ padding: "30px 40px" }}>
      <h2 style={{ fontSize: "22px", marginBottom: "6px" }}>
        {title}
      </h2>

      <p style={{ fontSize: "13px", color: "#777", marginBottom: "12px" }}>
        Scroll to explore more →
      </p>

      <div
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "auto",
        }}
      >
        {places.map((place) => (
          <ListingCard
            key={place.id}
            place={place}
            onLike={onLike}
          />
        ))}
      </div>
    </div>
  );
}

export default SectionRow;
