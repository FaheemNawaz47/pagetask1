import React from 'react';

interface Feature {
  text: string;
}

interface PricingCardProps {
  title: string;
  price: string;
  period?: string;
  features: Feature[];
  buttonText: string;
  buttonVariant?: 'default' | 'primary' | 'outline';
  popular?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  period = 'per year',
  features,
  buttonText,
  buttonVariant = 'default',
  popular = false,
}) => {
  return (
    <div className={`rounded-lg p-6 bg-white shadow-lg ${popular ? 'border-2 border-blue-500' : 'border border-gray-200'}`}>
      {popular && (
        <div className="bg-black text-white text-xs font-semibold px-3 py-1 rounded-full w-fit mb-4">
          MOST POPULAR
        </div>
      )}
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <div className="flex items-baseline mb-4">
        <span className="text-3xl font-bold">{price}</span>
        {period && <span className="text-gray-600 ml-1">{period}</span>}
      </div>
      <button
        className={`w-full py-2 px-4 rounded-md mb-6 transition-all ${
          buttonVariant === 'primary'
            ? 'bg-blue-600 text-white hover:bg-blue-700'
            : buttonVariant === 'outline'
            ? 'border-2 border-gray-800 hover:bg-gray-50'
            : 'bg-gray-100 hover:bg-gray-200'
        }`}
      >
        {buttonText}
      </button>
      <div className="space-y-3">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start">
            <svg
              className="w-5 h-5 text-gray-600 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="ml-3 text-gray-600">{feature.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingCard;