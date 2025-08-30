const Contact = () => {
  const handleSubmit = (FormData) => {
    const formInputData = Object.fromEntries(FormData.entries())
    console.log(formInputData)
    // Handle form submission here
  };

  return (
    <main className="min-h-screen py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Contact Us
        </h1>

        <div
          className="relative border-2 border-transparent 
          [background:linear-gradient(71deg,#080509,#1a171c,#080509)] 
          bg-clip-padding rounded-[30px] p-8 
          overflow-hidden shadow-lg"
        >
          {/* Form Container */}
          <form action={handleSubmit} className="space-y-6 relative z-10">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-gray-300 mb-2 text-sm font-medium"
              >
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 
                text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
                transition duration-200"
                placeholder="John Doe"
                required
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-gray-300 mb-2 text-sm font-medium"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 
                text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
                transition duration-200"
                placeholder="john@example.com"
                required
              />
            </div>

            {/* Subject Field */}
            <div>
              <label
                htmlFor="subject"
                className="block text-gray-300 mb-2 text-sm font-medium"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 
                text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
                transition duration-200"
                placeholder="How can we help?"
                required
              />
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-gray-300 mb-2 text-sm font-medium"
              >
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                name="message"
                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 
                text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
                transition duration-200 resize-none"
                placeholder="Your message here..."
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-600 text-white font-semibold py-3  cursor-pointer
              rounded-xl transition duration-300 transform hover:scale-[1.02]"
            >
              Send Message
            </button>
          </form>

          {/* Decorative gradient elements */}
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </main>
  );
};

export default Contact;
