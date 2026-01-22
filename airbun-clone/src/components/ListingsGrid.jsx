import ListingCard from "./ListingCard";

function ListingsGrid({ places }) {
  return (
    <div
      className="
        grid
        grid-cols-4
        lg:grid-cols-5
        gap-8
        px-10
        py-8
      "
    >
      {places.slice(0, 20).map((place) => (
        <ListingCard key={place.id} place={place} />
      ))}
    </div>
  );
}

export default ListingsGrid;
