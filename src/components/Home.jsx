import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import profile from "../assets/eigi.jpeg";


const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <div>

          <p className="text-cyan-400 text-lg mb-2">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold">
            Abash Naorem
          </h1>

          <div className="text-2xl mt-5 font-semibold text-blue-400">
            <TypeAnimation
              sequence={[
                "Computer Science Engineering Student",
                2000,
                "AI Developer",
                2000,
                "Full Stack Developer",
                2000,
                "Java Programmer",
                2000,
              ]}
              wrapper="span"
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-300 mt-8 leading-8 max-w-xl">
            Passionate about Artificial Intelligence and Full Stack
            Development. I enjoy building modern web applications,
            solving real-world problems, and continuously learning new
            technologies.
          </p>

          <div className="flex gap-4 mt-8">

            <a
              href="/resume.pdf"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg flex items-center gap-2"
            >
              <FaDownload />
              Resume
            </a>

            <a
              href="https://github.com/Abash223"
              target="_blank"
              rel="noreferrer"
              className="border border-gray-600 px-5 py-3 rounded-lg hover:bg-gray-800"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/abash-naorem-469393373/"
              target="_blank"
              rel="noreferrer"
              className="border border-gray-600 px-5 py-3 rounded-lg hover:bg-gray-800"
            >
              <FaLinkedin size={22} />
            </a>

          </div>

        </div>

        {/* Right */}

        <div className="flex justify-center">

          <img
            src={profile}
            alt="Abash Naorem"
            className="w-80 h-80 rounded-full object-cover border-4 border-cyan-400 shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
};

export default Home;