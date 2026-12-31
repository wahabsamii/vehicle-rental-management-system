import React from 'react';
import processImage from '../assets/images/rental-process.jfif';
const steps = [
  {
    id: 1,
    title: 'Choose Your Vehicle',
    description:
      'Explore our wide range of vehicles and select the perfect car that matches your needs, preferences, and budget.',
  },
  {
    id: 2,
    title: 'Select Your Rental Dates',
    description:
      'Choose your preferred pickup and return dates. Check vehicle availability and plan your journey with ease.',
  },
  {
    id: 3,
    title: 'Complete Your Booking',
    description:
      'Provide your details, review your rental information, and confirm your reservation through our simple booking process.',
  },
  {
    id: 4,
    title: 'Enjoy Your Journey',
    description:
      'Pick up your vehicle and enjoy a comfortable, reliable, and hassle-free driving experience with RideEasy.',
  },
];

function RentalProcess() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* Left Image */}
          <div className="w-full">
            <img
              src={processImage}
              alt="Customer receiving a rental car"
              className="w-full h-[350px] lg:h-[500px] object-cover rounded-2xl"
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col gap-7 lg:gap-9">
            {steps.map((step) => (
              <div key={step.id}>

                {/* Number and Title */}
                <div className="flex items-center gap-4 mb-3">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-[#5937E0] text-white flex items-center justify-center text-sm font-semibold">
                    {step.id}
                  </span>

                  <h3 className="text-lg md:text-xl font-bold text-gray-900">
                    {step.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm md:text-base text-gray-500 leading-relaxed">
                  {step.description}
                </p>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default RentalProcess;