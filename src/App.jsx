import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      <Navbar />

      <section
        id="home"
        className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      >
        <p className="text-purple-600 text-lg tracking-[5px] mb-4">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1 className="text-[90px] md:text-[150px] lg:text-[150px] font-extrabold text-white [-webkit-text-stroke:2px_#C4A1E8]  [text-shadow:0px_15px_15px_rgba(147,51,234,0.25)]">
          NETHRA PAWANI
        </h1>

        <h4 className="text-xl md:text-2xl font-semibold mt-10">
          Software Development Student
        </h4>

        <p className="text-gray-500 max-w-xl mt-4">
          Passionate about building creative and modern web applications.
        </p>

        <button className="mt-8 px-8 py-3 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition">
          Work With Me
        </button>

      </section>


      <section
        id="about"
        className="min-h-screen bg-white flex items-center px-8 md:px-20 py-20"
      >
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">

          {/* Left Side - Picture */}
          <div className="flex justify-center">
            <img
              src="/profile.jpg"
              alt="My Profile"
              className="w-72 h-96 object-cover rounded-2xl shadow-[0px_15px_500px_rgba(147,51,234,0.25)]"
            />
          </div>

          {/* Right Side - Description */}
          <div className="text-left">


            <h2 className="text-5xl font-bold text-purple-700 mt-3 mb-8">
              About Me
            </h2>

            <p className="text-purple-500 text-lg leading-8">
              Hello! I'm a Software Development student passionate
              about creating modern and user-friendly applications.
              I enjoy learning Java, JavaScript, React and exploring
              new technologies.
            </p>

            <p className="text-purple-500 text-lg leading-8 mt-5">
              My goal is to become a skilled software developer
              and build creative solutions through continuous
              learning and practical experience.
            </p>

          </div>

        </div>
      </section>

      <Skills />
      <Projects />
      <Contact />

    </div>
  );
}

export default App;
