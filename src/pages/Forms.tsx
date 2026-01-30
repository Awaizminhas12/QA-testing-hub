import { useState, FormEvent } from 'react';

function Forms() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <h1
        id="forms-title"
        data-testid="forms-title"
        className="text-4xl font-bold text-slate-800 mb-8"
      >
        Registration Form Testing
      </h1>

      <div className="max-w-2xl mx-auto">
        <form
          id="registration-form"
          data-testid="registration-form"
          onSubmit={handleSubmit}
          className="border-2 border-slate-300 rounded-lg p-8 bg-white shadow-lg"
        >
          <div className="mb-6">
            <label
              htmlFor="input-username"
              id="label-username"
              data-testid="label-username"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Username
            </label>
            <input
              type="text"
              id="input-username"
              data-testid="input-username"
              className="w-full px-4 py-2 border-2 border-slate-300 rounded focus:outline-none focus:border-blue-500"
              placeholder="Enter your username"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="input-email"
              id="label-email"
              data-testid="label-email"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="input-email"
              data-testid="input-email"
              className="w-full px-4 py-2 border-2 border-slate-300 rounded focus:outline-none focus:border-blue-500"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-6">
            <label
              id="label-subscription"
              data-testid="label-subscription"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Subscription Type
            </label>
            <div className="border-2 border-slate-200 rounded p-4 bg-slate-50">
              <div className="flex items-center mb-2">
                <input
                  type="radio"
                  id="radio-free"
                  data-testid="radio-free"
                  name="subscription"
                  value="free"
                  className="mr-2"
                />
                <label htmlFor="radio-free" className="text-slate-700">
                  Free
                </label>
              </div>
              <div className="flex items-center mb-2">
                <input
                  type="radio"
                  id="radio-basic"
                  data-testid="radio-basic"
                  name="subscription"
                  value="basic"
                  className="mr-2"
                />
                <label htmlFor="radio-basic" className="text-slate-700">
                  Basic
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="radio-premium"
                  data-testid="radio-premium"
                  name="subscription"
                  value="premium"
                  className="mr-2"
                />
                <label htmlFor="radio-premium" className="text-slate-700">
                  Premium
                </label>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label
              id="label-interests"
              data-testid="label-interests"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Interests
            </label>
            <div className="border-2 border-slate-200 rounded p-4 bg-slate-50">
              <div className="flex items-center mb-2">
                <input
                  type="checkbox"
                  id="checkbox-coding"
                  data-testid="checkbox-coding"
                  value="coding"
                  className="mr-2"
                />
                <label htmlFor="checkbox-coding" className="text-slate-700">
                  Coding
                </label>
              </div>
              <div className="flex items-center mb-2">
                <input
                  type="checkbox"
                  id="checkbox-design"
                  data-testid="checkbox-design"
                  value="design"
                  className="mr-2"
                />
                <label htmlFor="checkbox-design" className="text-slate-700">
                  Design
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="checkbox-testing"
                  data-testid="checkbox-testing"
                  value="testing"
                  className="mr-2"
                />
                <label htmlFor="checkbox-testing" className="text-slate-700">
                  Testing
                </label>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label
              htmlFor="select-country"
              id="label-country"
              data-testid="label-country"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Country
            </label>
            <select
              id="select-country"
              data-testid="select-country"
              className="w-full px-4 py-2 border-2 border-slate-300 rounded focus:outline-none focus:border-blue-500"
            >
              <option value="">Select a country</option>
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="ca">Canada</option>
              <option value="au">Australia</option>
              <option value="de">Germany</option>
              <option value="fr">France</option>
              <option value="jp">Japan</option>
            </select>
          </div>

          <div className="mb-8">
            <label
              htmlFor="input-date"
              id="label-date"
              data-testid="label-date"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Date of Birth
            </label>
            <input
              type="date"
              id="input-date"
              data-testid="input-date"
              className="w-full px-4 py-2 border-2 border-slate-300 rounded focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="border-2 border-blue-300 rounded p-4 bg-blue-50">
            <button
              type="submit"
              id="button-submit"
              data-testid="button-submit"
              className="w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700 transition-colors"
            >
              Submit Registration
            </button>
          </div>

          {showSuccess && (
            <div
              id="success-message"
              data-testid="success-message"
              className="mt-6 p-4 bg-green-100 border-2 border-green-500 text-green-800 rounded"
            >
              Registration submitted successfully!
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default Forms;
