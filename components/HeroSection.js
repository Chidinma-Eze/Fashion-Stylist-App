import Image from 'public/images';
import heroImage from '../public/hero-outfit.jpg.jpeg';

export default function HeroSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center px-6 md:px-0">
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Style smarter. Instantly.
          </h1>
          <p className="text-gray-700 text-lg md:text-xl">
            Curated outfit suggestions generated from what you browse.
          </p>
          <button className="mt-4 px-8 py-3 bg-beige-400 text-gray-900 font-semibold rounded-md hover:bg-beige-500 transition">
            Explore looks
          </button>
        </div>
        <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
          <Image
            src={heroImage}
            alt="Featured Outfit"
            className="rounded-lg shadow-lg"
            width={500}
            height={500}
          />
        </div>
      </div>
    </section>
  );
}