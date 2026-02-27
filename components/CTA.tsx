export default function CTA() {
  return (
    <section className="relative z-10 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          Ready to Build Something Amazing?
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded transition-colors">
            Contact Us
          </button>
          <button className="px-8 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white font-semibold rounded transition-colors">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
