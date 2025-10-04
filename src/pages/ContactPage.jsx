import React from "react";

const ContactPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <p className="text-gray-600 mb-4">
        Have questions or need help? Reach out to us.
      </p>
      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 border rounded-lg"
        />
        <textarea
          placeholder="Message"
          rows={5}
          className="p-3 border rounded-lg"
        />
        <button className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactPage;
