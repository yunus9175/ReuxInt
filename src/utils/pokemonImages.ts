const fetchImages = (modules: Record<string, { default: string } | string>) => {
  const images: Record<string, string> = {};

  Object.entries(modules).forEach(([path, module]) => {
    const filename = path.split("/").pop() ?? "";
    const key = filename.replace(/\.(png|jpe?g|svg)$/i, "");
    images[key] = typeof module === "string" ? module : module.default;
  });

  return images;
};

export const images = fetchImages(
  import.meta.glob("../assets/pokemons/shiny/*.{png,jpg,jpeg,svg}", {
    eager: true,
  })
);

export const defaultImages = fetchImages(
  import.meta.glob("../assets/pokemons/default/*.{png,jpg,jpeg,svg}", {
    eager: true,
  })
);
