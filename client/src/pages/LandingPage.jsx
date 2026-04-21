import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">ExpenseTracker</h1>
        <div className="space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Track Your Expenses <br /> Smarter & Faster
        </h2>
        <p className="max-w-xl text-gray-600 mb-8">
          Manage your daily spending, categorize expenses, and gain insights
          into your financial habits — all in one place.
        </p>
        <Link
          to="/signup"
          className="px-6 py-3 bg-blue-600 text-white text-lg rounded-xl hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
      </section>

      {/* Features Section */}
      <section className="px-8 py-16 bg-white">
        <h3 className="text-3xl font-semibold text-center mb-12">
          Features
        </h3>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Feature 1 */}
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
            <h4 className="text-xl font-semibold mb-3">Easy Expense Tracking</h4>
            <p className="text-gray-600">
              Quickly add and manage your daily expenses with a simple interface.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
            <h4 className="text-xl font-semibold mb-3">Custom Categories</h4>
            <p className="text-gray-600">
              Create your own categories and subcategories for better organization.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
            <h4 className="text-xl font-semibold mb-3">Insights & Analytics</h4>
            <p className="text-gray-600">
              Visualize your spending habits and make smarter financial decisions.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16 px-6">
        <h3 className="text-3xl font-semibold mb-4">
          Take Control of Your Finances Today
        </h3>
        <p className="text-gray-600 mb-6">
          Start tracking your expenses and improve your financial health.
        </p>
        <Link
          to="/signup"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          Create Free Account
        </Link>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} ExpenseTracker. All rights reserved.
      </footer>
    </div>
  );
}

export default LandingPage;