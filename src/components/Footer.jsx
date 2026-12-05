const socials = [
  ["https://www.instagram.com/reesarosyid/", "instagram", "Instagram", "@reesarosyid"],
  ["https://www.linkedin.com/in/mreesarosyid/", "linkedin", "LinkedIn", "in/mreesarosyid"],
  ["https://github.com/reesarosyid", "github", "GitHub", "@reesarosyid"],
];

// The counter uses document.write, which React pages cannot run, so it gets its own document.
const counter = `<base target="_blank"><body style="margin:0;text-align:center;font:14px sans-serif">
<a href="http://www.freevisitorcounters.com" style="color:#fff;text-decoration:none">Free Visitor Counters</a>
<script src="https://www.freevisitorcounters.com/auth.php?id=680b510c41494db67dca0a5a271fab593d4a0a77"></script>
<script src="https://www.freevisitorcounters.com/en/home/counter/1283276/t/0"></script>`;

export default function Footer() {
  return (
    <footer className="bg-base-300 text-base-content p-8 shadow-down">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <nav aria-label="About Me">
          <h6 className="footer-title text-xl font-semibold mb-4">About Me</h6>
          <p className="text-pretty">
            I’m passionate about data science, AI, and deep learning, specializing in predictive models and automation to improve efficiency.
            With experience in Python, TensorFlow, and data analysis, I focus on solving complex problems and staying ahead in the ever-evolving tech field.
            My goal is to continue growing my skills and contribute to innovative projects.
          </p>
        </nav>

        <nav aria-label="Contact Me">
          <h6 className="footer-title text-xl font-semibold mb-4">Get in Touch</h6>
          <ul className="space-y-4">
            <li>
              <a href="mailto:reesarosyid@gmail.com" className="hover:text-primary flex items-center gap-3 hover:text-yellow-400 transition-all duration-300">
                <img src="/Img/Icon/gmail.svg" alt="Email Icon" className="fill-current" />
                <span className="text-sm">mreesa669@gmail.com</span>
              </a>
            </li>
            <li>
              <p className="hover:text-primary flex items-center gap-3 hover:text-yellow-400 transition-all duration-300">
                <img src="/Img/Icon/location.svg" alt="Location Icon" className="fill-current" />
                <span className="text-sm">Semarang, Indonesia</span>
              </p>
            </li>
            <li>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <iframe
                  title="Map of Semarang"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.9531104380313!2d110.40245207415391!3d-7.008240670392493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708b4d7d7e4907%3A0x2e3e3b5a2d7ea39c!2sSemarang%2C%20Central%20Java%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1699361234567!5m2!1sen!2sid"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </li>
          </ul>
        </nav>

        <div className="flex justify-between items-start gap-8">
          <nav aria-label="Social Media" className="w-1/2">
            <h6 className="footer-title text-xl font-semibold mb-4">Follow Me</h6>
            <div className="flex flex-col items-start gap-4">
              {socials.map(([href, icon, name, handle]) => (
                <a key={icon} href={href} target="_blank" className="hover:text-primary flex items-center gap-3 hover:text-yellow-400 transition-all duration-300">
                  <img src={`/Img/Icon/${icon}.svg`} alt={`${name} Icon`} className="fill-current" />
                  <span className="text-sm">{handle}</span>
                </a>
              ))}
            </div>
          </nav>

          <nav aria-label="Visitor Counter" className="w-1/2 text-center">
            <iframe title="Visitor counter" srcDoc={counter} className="w-full h-24 border-0" />
          </nav>
        </div>
      </div>

      <div className="text-center mt-8">
        <p className="text-sm text-gray-500 flex justify-center items-center gap-0.5">
          © 2024 <span className="font-semibold text-gray-800">Muhammad Reesa Rosyid</span>.
          Built with
          <img src="/Img/Icon/chatgpt.svg" alt="ChatGPT logo" className="w-5 h-5" />
          and
          <span className="text-red-500">❤️</span>.
        </p>
      </div>
    </footer>
  );
}
