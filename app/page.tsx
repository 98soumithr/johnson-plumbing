export default function Home() {
  return (
    <div className="min-h-screen bg-cream-100">
      {/* Hero */}
      <section className="bg-navy-900 text-cream-100 py-section-lg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl font-bold mb-6">Johnson & Sons Plumbing</h1>
          <p className="text-xl mb-8">Expert plumbing services in Sarasota, FL</p>
          <p className="text-lg text-cream-200 mb-8">30+ years experience • 24/7 emergency service • Free estimates</p>
          <button className="bg-copper-500 hover:bg-copper-400 text-navy-900 px-8 py-3 rounded-full font-semibold">
            Get a Free Estimate
          </button>
        </div>
      </section>

      {/* Services */}
      <section className="py-section-lg px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-navy-900 mb-12 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Drain Cleaning", icon: "🔧" },
              { title: "Water Heater Repair", icon: "🚰" },
              { title: "Emergency Service", icon: "🚨" },
            ].map((service) => (
              <div key={service.title} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-navy-900">{service.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 text-cream-100 py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p>© 2024 Johnson & Sons Plumbing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
