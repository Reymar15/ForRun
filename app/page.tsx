import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-800 dark:bg-black dark:text-zinc-100">

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/restaurant.jpg" // add your restaurant image in public folder
            alt="Restaurant"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>

        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to <span className="text-amber-500">Delicious Bites</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-zinc-200">
            Fresh ingredients, authentic flavors, and a warm atmosphere.
          </p>

          <div className="flex gap-4 justify-center">
            <button className="px-6 py-3 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition">
              View Menu
            </button>
            <button className="px-6 py-3 border border-white rounded-full hover:bg-white hover:text-black transition">
              Book a Table
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Image
            src="/about.jpg" // add image in public folder
            alt="About us"
            width={600}
            height={400}
            className="rounded-2xl object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-7">
            At Delicious Bites, we believe food should be an experience.
            Our chefs combine traditional recipes with modern creativity
            to bring you unforgettable flavors.
          </p>
        </div>
      </section>


      {/* Footer */}
      <footer className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
        © {new Date().getFullYear()} Delicious Bites. All rights reserved.
      </footer>
    </div>
  );
}