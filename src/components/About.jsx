import { FaUserGraduate, FaLaptopCode, FaFutbol } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          About Me
        </h2>

        <div className="w-24 h-1 bg-cyan-400 mx-auto mb-14"></div>

        <div className="gap-12 items-center">

         
          {/* Right */}

          <div>

            <h3 className="text-3xl font-bold mb-6">
              I'm Abash Naorem
            </h3>

            <p className="text-gray-300 leading-8 mb-6">

              I am a final-year Computer Science Engineering student
              passionate about Full Stack Development and Artificial
              Intelligence.

              I enjoy building responsive web applications, learning
              modern technologies, and solving real-world problems
              through software.

            </p>

            <div className="grid grid-cols-2 gap-5 mt-10">

              <div className="bg-slate-800 rounded-xl p-5">

                <FaUserGraduate
                  className="text-cyan-400 text-3xl mb-4"
                />

                <h4 className="font-semibold text-xl">
                  Education
                </h4>

                <p className="text-gray-400 mt-2">
                  B.E Computer Science Engineering
                </p>

              </div>

              <div className="bg-slate-800 rounded-xl p-5">

                <FaLaptopCode
                  className="text-cyan-400 text-3xl mb-4"
                />

                <h4 className="font-semibold text-xl">
                  Interests
                </h4>

                <p className="text-gray-400 mt-2">
                  AI & Full Stack Development
                </p>

              </div>

              <div className="bg-slate-800 rounded-xl p-5">

                <FaFutbol
                  className="text-cyan-400 text-3xl mb-4"
                />

                <h4 className="font-semibold text-xl">
                  Hobby
                </h4>

                <p className="text-gray-400 mt-2">
                  Playing Football
                </p>

              </div>

              <div className="bg-slate-800 rounded-xl p-5">

                <h4 className="font-semibold text-xl">
                  Goal
                </h4>

                <p className="text-gray-400 mt-2">
                  Software Engineer
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;