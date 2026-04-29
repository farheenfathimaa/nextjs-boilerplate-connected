import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden bg-orange-50 dark:bg-orange-950/20">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100 to-transparent dark:from-zinc-900 dark:to-transparent z-10" />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Food as <span className="text-orange-500">preventive pharmacy!</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Mauris mattis auctor cursus. Phasellus tellus tellus, imperdiet ut imperdiet eu, iaculis a sem. Donec vehicula luctus nunc in laoreet...
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/shop" className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold text-lg transition-transform hover:scale-105 shadow-xl shadow-orange-500/30">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-4 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-900 dark:text-white">Shop By Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {['nuts', 'seeds', 'millets', 'super food', 'dry fruits', 'nosh on', 'energy bar', 'spreads'].map((cat) => (
              <Link key={cat} href={`/shop?category=${cat.replace(' ', '-')}`} className="group block text-center">
                <div className="aspect-square bg-orange-100 dark:bg-zinc-900 rounded-2xl flex items-center justify-center mb-4 overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                  <div className="w-16 h-16 bg-orange-200 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold group-hover:scale-110 transition-transform">
                    {cat[0].toUpperCase()}
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
