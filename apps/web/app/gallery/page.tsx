import { fetchGallery } from "@repo/db";

export default async function GalleryPage() {
  const gallery = await fetchGallery();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Gallery</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {gallery.map((item) => (
          <figure key={item.id} className="overflow-hidden rounded-lg border">
            <img src={item.image_url} alt="Event" className="w-full h-52 object-cover" />
          </figure>
        ))}
      </div>
    </main>
  );
}
