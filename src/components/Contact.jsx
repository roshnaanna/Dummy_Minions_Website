const Contact = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6">
       <div id="contact" className="contact-section">
        <h2 className="text-3xl font-bold text-center mb-10 transform transition duration-300 hover:scale-105">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">

          {/* Address */}
          <div className="border rounded-xl p-6 hover:shadow-lg transform transition duration-300 hover:scale-105">
            <h3 className="text-xl font-semibold mb-2">📍 Address</h3>
            <p className="text-gray-600">
              Minions Street,<br />
              Banana City,<br />
              Cartoon World
            </p>
          </div>

          {/* Phone */}
          <div className="border rounded-xl p-6 hover:shadow-lg transform transition duration-300 hover:scale-105">
            <h3 className="text-xl font-semibold mb-2">📞 Phone</h3>
            <p className="text-gray-600">+91 98765 43210</p>
            <p className="text-gray-600">+91 91234 56789</p>
          </div>

          {/* Email */}
          <div className="border rounded-xl p-6 hover:shadow-lg transform transition duration-300 hover:scale-105">
            <h3 className="text-xl font-semibold mb-2">✉️ Email</h3>
            <p className="text-gray-600">minions@dummyshop.com</p>
            <p className="text-gray-600">support@minions.com</p>
          </div>

        </div>
        </div> 
      </div>
    </section>
  );
};

export default Contact;
