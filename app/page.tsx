import PricingCard from '../components/PricingCard';

export default function Home() {
  const plans = [
    {
      title: 'Starter',
      price: '$0',
      buttonText: 'Signup',
      buttonVariant: 'default' as const,
      features: [
        { text: '25 recordings' },
        { text: '5-minute video recording limit' },
        { text: 'Unlimited meeting recording length' },
        { text: 'Transcriptions in 50+ languages' },
      ],
    },
    {
      title: 'Business',
      price: '$180',
      buttonText: 'Try for free',
      buttonVariant: 'default' as const,
      features: [
        { text: 'Everything in Starter, plus:' },
        { text: 'Unlimited videos' },
        { text: 'Basic video editing' },
        { text: 'Upload and download videos' },
        { text: 'Request email to view' },
      ],
    },
    {
      title: 'Business + AI',
      price: '$240',
      buttonText: 'Try for free',
      buttonVariant: 'primary' as const,
      popular: true,
      features: [
        { text: 'Everything in Business, plus:' },
        { text: 'Automatic video enhancement' },
        { text: 'Advanced editing' },
        { text: 'Video-to-text automation' },
        { text: 'Video variables' },
        { text: 'Automatic meeting notes and reviews' },
      ],
    },
    {
      title: 'Enterprise',
      price: '$240',
      buttonText: 'Contact Sales',
      buttonVariant: 'outline' as const,
      features: [
        { text: 'Everything in Business+AI, plus:' },
        { text: 'Advanced security (SOC/CCMI)' },
        { text: 'Custom data retention policies' },
        { text: 'Custom data retention' },
        { text: 'Salesforce integration' },
        { text: 'Admin analytics' },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-2">
            <span>Team Size:</span>
            <span className="font-semibold">1</span>
            <span>users</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Bill me:</span>
            <div className="flex items-center space-x-2">
              <label className="inline-flex items-center">
                <input type="radio" name="billing" className="form-radio" />
                <span className="ml-2">Monthly</span>
              </label>
              <label className="inline-flex items-center">
                <input type="radio" name="billing" className="form-radio" defaultChecked />
                <span className="ml-2">Annually</span>
              </label>
            </div>
            <a href="#" className="text-blue-600 hover:underline">
              Save up to 70.17%
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </div>
    </main>
  );
}