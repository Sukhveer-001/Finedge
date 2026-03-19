import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="bg-white text-gray-900">
      {/* HERO - INDUSTRIAL STYLE */}
      <section className="relative h-[85vh] flex items-center px-6">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-5xl text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-tight"
          >
            Wrought Iron & Metal Components Manufacturer for Global Markets
          </motion.h1>

          <p className="mt-6 text-lg text-gray-300 max-w-2xl">
            Based in Ludhiana, India — Manufacturing and exporting decorative
            brass, wrought iron, ornamental iron and hardware components
            worldwide.
          </p>

          {/* TRUST POINTS */}
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-gray-200">
            <span>✔ Bulk Production Capability</span>
            <span>✔ Custom Manufacturing</span>
            <span>✔ Export Ready</span>
          </div>

          <div className="mt-8">
            <Button className="px-8 py-4 text-lg bg-white text-black hover:bg-gray-200">
              Request a Quote
            </Button>
          </div>
        </div>
      </section>

      {/* PRODUCT GRID - HARD STYLE */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Product Categories</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Wrought Iron Components",
              img: "/images/wrought_iron_railing.jpg",
            },
            {
              name: "Fencing & Railings",
              img: "/images/fencing.jpg",
            },
            {
              name: "Gate Grill Parts",
              img: "/images/gate_grill.jpg",
            },
            {
              name: "Ornamental Iron",
              img: "/images/ornamental_iron.jpg",
            },
            {
              name: "Hardware & Accessories",
              img: "/images/hardware_tools.jpg",
            },
            {
              name: "Decorative Brass Products",
              img: "/images/brass.jpg",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="border border-gray-300 hover:border-black transition overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-52 md:h-60 lg:h-72 object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MANUFACTURING STRENGTH */}
      <section className="bg-neutral-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Our Manufacturing Strength
            </h2>

            <ul className="space-y-4 text-gray-300">
              <li>✔ Advanced machinery and production setup</li>
              <li>✔ Skilled workforce with industry expertise</li>
              <li>✔ Capability for large volume orders</li>
              <li>✔ Strict quality inspection processes</li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-lg h-80 md:h-auto">
            <img
              src="/images/factory.jpg"
              alt="Manufacturing Strength"
              className="w-full h-full object-cover md:object-contain"
            />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - STRONG VERSION */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Why Choose FINEDGE INC.</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Consistent Bulk Production",
              desc: "Efficient systems to handle large export orders without compromise",
            },
            {
              title: "Strict Quality Control",
              desc: "Every product goes through defined inspection processes",
            },
            {
              title: "On-Time Export Delivery",
              desc: "Reliable logistics and commitment to shipment timelines",
            },
          ].map((item, i) => (
            <div key={i}>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA - HARD CLOSE */}
      <section className="bg-black text-white py-20 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Request a Quote for Bulk Orders
        </h2>

        <p className="mt-4 text-gray-400">
          Contact us with your requirements and get a competitive quotation
        </p>

        <Button className="mt-6 px-8 py-4 text-lg bg-white text-black hover:bg-gray-200">
          Get Quote
        </Button>
      </section>
    </div>
  );
}
