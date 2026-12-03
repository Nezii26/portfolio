
function Contact() {
  return (
    <section
      id="contact"
      className="bg-white px-6 md:px-20 py-24"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-purple-400 tracking-[4px] font-semibold">
            GET IN TOUCH
          </p>

          <h2 className="text-5xl font-bold text-purple-700 mt-3">
            Contact Me
          </h2>

          <p className="text-gray-500 mt-4">
            Feel free to contact me anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Contact Details */}
          <div className="space-y-7">

            <div>
              <h3 className="font-semibold text-gray-800">
                Email
              </h3>
              <a
                href="mailto:pawaninethra928email@gmail.com"
                className="text-purple-600 hover:text-purple-800"
              >
                pawaninethra928email@gmail.com
              </a>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">
                Phone
              </h3>
              <a
                className="text-purple-600 hover:text-purple-800"
              >
                +94 74 ### ###9
              </a>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">
                LinkedIn
              </h3>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="text-purple-600 hover:text-purple-800"
              >
                www.linkedin.com/in/nethra-pawani  →
              </a>
            </div>

          </div>

          {/* Message Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for your message!");
              e.target.reset();
            }}
            className="bg-[#F8F4FF] p-8 rounded-2xl space-y-5"
          >
            <h3 className="text-2xl font-bold text-purple-800">
              Send a Message
            </h3>

            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full p-3 rounded-lg border border-purple-100 outline-none focus:border-purple-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              required
              className="w-full p-3 rounded-lg border border-purple-100 outline-none focus:border-purple-400"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              required
              className="w-full p-3 rounded-lg border border-purple-100 outline-none focus:border-purple-400 resize-none"
            />

            <button
              type="submit"
              className="bg-purple-600 text-white px-7 py-3 rounded-full hover:bg-purple-700 transition"
            >
              Send Message →
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
