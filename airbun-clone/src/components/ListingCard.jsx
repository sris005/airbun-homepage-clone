import { useState } from "react";

function ListingCard({ place, onLike }) {
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    onLike(!liked);
  };

  return (
    <div style={{ minWidth: "220px" }}>
      <div style={{ position: "relative" }}>
        <img
          src={place.img}
          alt={place.name}
          style={{
            width: "220px",
            height: "220px",
            borderRadius: "14px",
            objectFit: "cover",
          }}
        />

        {/* Guest Favourite badge */}
        {place.rating >= 4.7 && (
          <div
            style={{
              position: "absolute",
              top: "10px",
              left: "10px",
              background: "white",
              padding: "4px 8px",
              borderRadius: "12px",
              fontSize: "12px",
              fontWeight: "600",
            }}
          >
            Guest favourite
          </div>
        )}

        {/* Heart icon */}
        <span
          onClick={handleLike}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: "white",
            borderRadius: "50%",
            padding: "4px",
            cursor: "pointer",
          }}
        >
          {liked ? "❤️" : "🤍"}
        </span>
      </div>

      <div style={{ marginTop: "6px" }}>
        <div style={{ fontWeight: "600", fontSize: "14px" }}>
          {place.name}
        </div>
        <div style={{ fontSize: "13px", color: "#555" }}>
          {place.price}
        </div>
        <div style={{ fontSize: "13px" }}>
          ⭐ {place.rating}
        </div>
      </div>
    </div>
  );
}

export default ListingCard;
