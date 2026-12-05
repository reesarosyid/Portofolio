import Footer from "../components/Footer";
import Header from "../components/Header";
import PublicationCard from "../components/PublicationCard";
import SkillsCertificates from "../components/SkillsCertificates";
import education from "../data/dataEducation.json";
import experience from "../data/dataExperience.json";
import publications from "../data/dataPublication.json";

export default function Home() {
  return (
    <>
      <Header />

      <section id="Profile" className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 px-6 py-32 sm:py-40 lg:px-24 bg-white">
        <div className="flex flex-col lg:flex-row items-center lg:items-start lg:justify-between">
          <div className="order-1 lg:order-2 mt-10 lg:mt-0 lg:mr-8 flex justify-center lg:justify-start">
            <img src="/Img/Profile/Profile.png" alt="Muhammad Reesa Rosyid" className="rounded-full shadow-2xl border-4 border-white w-36 h-36 sm:w-48 sm:h-48 lg:w-64 lg:h-64" />
          </div>
          <div className="order-2 lg:order-1">
            <h1 className="text-5xl font-extrabold text-cyan-400 sm:text-6xl drop-shadow-lg">
              Hi, I&apos;m <span className="text-yellow-400">Muhammad Reesa Rosyid</span>
            </h1>
            <h2 className="text-2xl font-semibold text-gray-300">Machine Learning and Data Enthusiast</h2>
            <p className="mt-6 text-lg text-gray-300 max-w-3xl">
              Aspiring computer science professional with a robust foundation in machine
              learning, quantum computing, and data-driven research, complemented by
              hands-on experience in developing innovative solutions for real-world
              problems. Passionate about harnessing cutting-edge technologies to
              address complex challenges, from AI-driven healthcare innovations to
              sustainable environmental management systems. Eager to contribute to
              collaborative, forward-thinking projects that push the boundaries of
              technological advancements and create meaningful impacts in both
              academic and industrial domains.
            </p>
          </div>
        </div>
        <div className="mt-8 flex space-x-6">
          {[
            ["https://www.instagram.com/reesarosyid/", "instagram", "Instagram"],
            ["https://www.linkedin.com/in/mreesarosyid/", "linkedin", "LinkedIn"],
            ["https://github.com/reesarosyid", "github", "GitHub"],
          ].map(([href, icon, name]) => (
            <a key={icon} href={href} target="_blank" className="transition-all hover:scale-110 hover:bg-yellow-400 rounded-full p-3 bg-gray-400">
              <img src={`/Img/Icon/${icon}.svg`} alt={name} className="w-8 h-8" />
            </a>
          ))}
        </div>

        <div className="mt-8 flex space-x-6">
          <a href="/data/Muhammad%20Reesa%20Rosyid_Resume.pdf" download="Resume_Muhammad_Reesa_Rosyid" className="font-semibold inline-block bg-yellow-400 text-black px-6 py-3 rounded-full hover:bg-yellow-700 transition-all">
            Download Resume
          </a>
        </div>
      </section>

      <section id="Project" className="items-center bg-gradient-to-r from-gray-800 via-gray-700 to-gray-600 px-6 py-20 sm:py-40 lg:px-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-yellow-500">Project</h2>
          <p className="mt-4 text-lg text-yellow-400">Explore my academic journey and the institutions that shaped my career.</p>
        </div>
        <div className="mt-12 flex overflow-x-auto pb-10 hide-scroll-bar space-x-6">
          <div className="flex flex-nowrap mx-auto space-x-10 mt-12">
            <div className="inline-block px-3">
              <div className="w-72 h-80 max-w-xs overflow-hidden rounded-lg shadow-md bg-gray-400 hover:shadow-xl hover:bg-gray-500 transition-shadow duration-300 ease-in-out p-6 transform hover:scale-105">
                <h3 className="text-xl font-semibold text-gray-900">E-Commerce Recommendation System</h3>
                <p className="mt-2 text-gray-800 text-sm">
                  Membangun sistem rekomendasi berbasis AI yang meningkatkan penjualan sebesar 20% dengan algoritma collaborative filtering.
                </p>
                <ul className="mt-2 text-gray-800 text-sm">
                  <li>- Akurasi: 95%</li>
                  <li>- Teknologi: Python, TensorFlow</li>
                </ul>
                <a href="https://github.com/username/project" className="mt-4 inline-block text-blue-700 font-medium">View on GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="Experience" className="relative bg-gradient-to-r from-gray-700 via-gray-600 to-gray-500 px-6 py-20 sm:py-40 lg:px-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-yellow-600">Experience</h2>
          <p className="mt-4 text-lg text-yellow-500">The places, lessons, and experiences that made me who I am today</p>
        </div>
        <div className="space-y-8">
          {experience.map((item) => (
            <div key={item._id.$oid}>
              <div className="bg-gray-400 shadow-lg rounded-xl p-8 transition-all transform hover:scale-105 hover:shadow-2xl hover:bg-gray-500">
                <div className="flex items-center border-b border-gray-800 pb-4 mb-4">
                  <img src={`/${item.img_path}`} alt={`${item.company} Logo`} className="w-12 h-12 mr-4 rounded-full shadow-lg" />
                  <div className="flex-grow">
                    <h3 className="text-2xl font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-800">{item.company}</p>
                    <p className="text-xs text-gray-700">{item.location} • {item.type}</p>
                  </div>
                  <span className="text-sm text-gray-800">{item.period.start} - {item.period.end}</span>
                </div>
                <div>
                  <h4 className="text-lg font-medium text-gray-800 mb-2">Highlights:</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    {item.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="Education" className="relative bg-gradient-to-r from-gray-600 via-gray-500 to-gray-400 px-6 py-20 sm:py-40 lg:px-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-yellow-600">Education</h2>
          <p className="mt-4 text-lg text-yellow-500">Explore my academic journey and the institutions that shaped my career.</p>
        </div>
        <div className="relative border-l-2 border-gray-200">
          {education.map((item) => (
            <div key={item._id.$oid} className="mb-8 flex">
              <div className="relative">
                <div className="absolute top-0 left-[-8px] w-3 h-3 bg-yellow-400 rounded-full border border-white" />
              </div>
              <div className="ml-10 flex items-start space-x-4">
                <img src={`/${item.img_path}`} alt={`${item.school} Logo`} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="text-sm text-white">{item.start_date} - {item.end_date}</p>
                  <h3 className="text-xl font-semibold text-black">{item.school}</h3>
                  <p className="text-gray-800">{item.field}</p>
                  <p className="mt-2 text-white">Grade: {item.grade}</p>
                  <p className="mt-2 text-white">Thesis: {item.thesis}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="Publication" className="relative bg-gradient-to-r from-gray-500 via-gray-400 to-gray-300 px-6 py-20 sm:py-40 lg:px-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-yellow-800">Publication</h2>
          <p className="mt-4 text-lg text-yellow-700">Contributions to Knowledge: My Published Works</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {publications.map((item) => (
            <PublicationCard key={item._id.$oid} item={item} />
          ))}
        </div>
      </section>

      <SkillsCertificates />
      <Footer />
    </>
  );
}
