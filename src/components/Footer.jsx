
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-yellow-400 mt-16">
{/* Social */}
<div>
  <h3 className="font-semibold text-center mb-4">Follow Us</h3>

  <div className="flex justify-center gap-4">
    {/* Facebook */}
    <a
      href="#"
      className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white
                 hover:bg-blue-700 transform transition duration-300 hover:scale-105"
      aria-label="Facebook"
    >
      <FaFacebookF />
    </a>

    {/* Instagram */}
    <a
      href="#"
      className="w-10 h-10 flex items-center justify-center rounded-full
                 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600
                 text-white hover:opacity-90 transform transition duration-300 hover:scale-105"
      aria-label="Instagram"
    >
      <FaInstagram />
    </a>

    {/* Twitter */}
    <a
      href="#"
      className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-500 text-white
                 hover:bg-sky-600 transform transition duration-300 hover:scale-105"
      aria-label="Twitter"
    >
      <FaTwitter />
    </a>
  </div>
</div>

  <div className=" border-yellow-500 mt-8 pt-4 text-center text-sm">
        © 1965–2025 Minions | Mini Website
      </div>

    </footer>
  );
};

export default Footer;
