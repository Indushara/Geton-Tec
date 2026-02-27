import SectionTitle from "./SectionTitle";

export default function WhoWeAre() {
  return (
    <section className="relative z-10 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <SectionTitle title="Who We Are" />
        <p className="text-lg text-gray-300 leading-relaxed">
          GetOn Tec is a forward-thinking technology company focused on building intelligent web platforms, AI systems, and scalable digital solutions. We combine innovation, creativity, and performance to deliver next-generation products.
        </p>
      </div>
    </section>
  );
}
