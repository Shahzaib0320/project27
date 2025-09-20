const Contact = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-lg mb-6">
        Leave a comment or get in touch with us using the form below.
      </p>
      <div className="max-w-md mx-auto">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <textarea
          placeholder="Leave your comment here..."
          className="w-full p-3 mb-4 border rounded-lg h-32 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
        ></textarea>
        <button className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition duration-300">
          Submit Comment
        </button>
      </div>
    </div>
  );
};

export default Contact;