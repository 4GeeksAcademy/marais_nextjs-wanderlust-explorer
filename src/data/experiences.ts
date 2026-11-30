export type Category = "Adventure" | "Culture" | "Food" | "Wellness" | "Nature";

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: Category;
  destination: string;
  price: number;
  rating: number;
  imageUrl: string;
}

const categoryNames: Category[] = ["Adventure", "Culture", "Food", "Wellness", "Nature"];
const destinations = ["Barcelona, Spain", "Lisbon, Portugal", "Kyoto, Japan", "Mexico City, Mexico", "Reykjavik, Iceland", "Cape Town, South Africa", "Marrakech, Morocco", "Vancouver, Canada", "Rome, Italy", "Bali, Indonesia"];
const titles: Record<Category, string[]> = {
  Adventure: ["Coastal kayak at sunrise", "Hidden canyon trek", "Cliffside cycling route", "Volcano trail expedition", "Forest zipline escape"],
  Culture: ["Old town stories walk", "Contemporary art studio tour", "Sunset architecture stroll", "Local craft traditions", "Neighborhood history walk"],
  Food: ["Market-to-table tasting", "Family-run tapas crawl", "Hands-on pasta workshop", "Street food after dark", "Coffee roastery discovery"],
  Wellness: ["Dawn yoga by the sea", "Thermal springs ritual", "Forest bathing session", "Sound healing retreat", "Mindful mountain breathing"],
  Nature: ["Wildflower meadow walk", "Birdwatching wetlands tour", "Waterfall picnic trail", "Urban garden discovery", "Coastal wildlife cruise"],
};
const photos = ["photo-1516483638261-f4dbaf036963", "photo-1500530855697-b586d89ba3ee", "photo-1470770841072-f978cf4d019e", "photo-1500534623283-312aade485b7", "photo-1518837695005-2083093ee35b"];

export const experiences: Experience[] = Array.from({ length: 100 }, (_, index) => {
  const category = categoryNames[index % categoryNames.length];
  const destination = destinations[(index * 3 + Math.floor(index / 5)) % destinations.length];
  return {
    id: `exp-${String(index + 1).padStart(3, "0")}`,
    title: `${titles[category][Math.floor(index / 5) % titles[category].length]} in ${destination.split(",")[0]}`,
    description: `Discover ${destination.split(",")[0]} through a small-group ${category.toLowerCase()} experience led by a passionate local. Connect with the landscape, stories and flavors that make this place unforgettable.`,
    category,
    destination,
    price: Number((24 + ((index * 17) % 126) + 0.99).toFixed(2)),
    rating: Number((4.6 + (index % 5) * 0.1).toFixed(1)),
    imageUrl: `https://images.unsplash.com/${photos[index % photos.length]}?auto=format&fit=crop&w=900&q=80`,
  };
});
