import {
  FaInstagram,
  FaFacebookF,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-sands font-medium text-rose py-14">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="font-ponnala text-4xl mb-2">LitaniStudio</h2>
          <p className="text-sm font-serif text-rose/80 leading-relaxed">
            Kami menghadirkan keindahan dalam setiap momen. LitaniStudio
            berkomitmen menciptakan kenangan abadi dengan sentuhan lembut dan
            profesional.
          </p>
        </div>

        {/* Navigasi */}
        <div>
          <h3 className="font-semibold text-xl mb-4 font-serif text-rose">
            Menu
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#home" className="hover:text-rose transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-rose transition">
                About
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-rose transition">
                Gallery
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-rose transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Kontak */}
        <div>
          <h3 className="font-semibold text-xl mb-4 font-serif text-rose">
            Contact
          </h3>
          <ul className="space-y-2 text-sm text-rose/90">
            <li>
              <FaEnvelope className="inline mr-2 text-rose" />{" "}
              hello@litanistudio.com
            </li>
            <li>
              <FaWhatsapp className="inline mr-2 text-rose" /> +62 812 3456 7890
            </li>
            <li>Jl. Melati Indah No. 27</li>
          </ul>
        </div>

        {/* Sosial Media */}
        <div>
          <h3 className="font-semibold text-xl mb-4 font-serif text-rose">
            Follow Us
          </h3>
          <div className="flex gap-4">
            <a
              href="#"
              className="bg-sand/10 p-3 rounded-full hover:bg-rose hover:text-sand transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="bg-sand/10 p-3 rounded-full hover:bg-rose hover:text-sand transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="mailto:hello@litanistudio.com"
              className="bg-sand/10 p-3 rounded-full hover:bg-rose hover:text-sand transition"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>

      {/* Garis pemisah */}
      <div className="mt-10 border-t border-sand/20"></div>

      {/* Copyright */}
      <div className="text-center text-sm text-sand/70 mt-4 font-serif">
        © {new Date().getFullYear()} LitaniStudio. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
