import React from 'react';
import { MapPinned, CarFront, Wallet } from 'lucide-react';

const benefits = [
  {
    icon: MapPinned,
    title: 'Availability',
    description:
      'Find and book your ideal vehicle whenever and wherever you need it.',
  },
  {
    icon: CarFront,
    title: 'Comfort',
    description:
      'Enjoy a smooth and comfortable journey with our well-maintained vehicles.',
  },
  {
    icon: Wallet,
    title: 'Savings',
    description:
      'Enjoy affordable rental rates with transparent pricing and no hidden charges.',
  },
];

function RentalBenefits() {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-16">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center"
            >
              <Icon
                size={48}
                strokeWidth={1.6}
                className="text-gray-900 mb-5"
              />

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed max-w-[280px]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RentalBenefits;