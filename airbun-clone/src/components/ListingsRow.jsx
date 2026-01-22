import ListingCard from "./ListingCard";

function ListingsRow({ title, places }) {
  return (
    <div className="px-8 py-6">
      {/* Section Title */}
      <h2 className="text-xl font-semibold mb-4">
        {title}
      </h2>

      {/* Horizontal Scroll */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {places.map((place) => (
          <ListingCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}

export default ListingsRow;
