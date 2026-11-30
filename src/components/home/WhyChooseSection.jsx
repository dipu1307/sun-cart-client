
import { Truck, ShieldCheck, RefreshCw, Headset } from "lucide-react";
const features = [
  {
    id: 1,
    title: "Free Shipping",
    description: "Enjoy free delivery on eligible orders.",
    icon: Truck,
  },
  {
    id: 2,
    title: "Secure Payment",
    description: "Your payments are always safe and secure.",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Easy Returns",
    description: "Hassle-free returns for a better experience.",
    icon: RefreshCw,
  },
  {
    id: 4,
    title: "24/7 Support",
    description: "We are always here to help you.",
    icon: Headset,
  },
];

const WhyChooseSection = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Why Choose SunCart?
        </h2>
        <p className="mt-3 text-gray-500">
          We make your shopping experience simple and enjoyable
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.id}
              className="rounded-xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-700">
                <Icon size={28} />
              </div>

              <h3 className="text-lg font-semibold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyChooseSection;
