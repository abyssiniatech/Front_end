import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faGithub,
  faXTwitter,
  faTiktok,
  faTelegram,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto text-center">
        <h2 className="text-xl font-semibold mb-4">Contact & Social Media</h2>

        <div className="flex justify-center space-x-6 text-3xl">
          <a href="#" className="hover:text-blue-500">
            <FontAwesomeIcon icon={faFacebook} />
          </a>

          <a href="#" className="hover:text-pink-500">
            <FontAwesomeIcon icon={faInstagram} />
          </a>

          <a href="#" className="hover:text-blue-400">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>

          <a href="#" className="hover:text-gray-300">
            <FontAwesomeIcon icon={faGithub} />
          </a>

          <a href="#" className="hover:text-white">
            <FontAwesomeIcon icon={faXTwitter} />
          </a>

          <a href="#" className="hover:text-black">
            <FontAwesomeIcon icon={faTiktok} />
          </a>

          <a href="#" className="hover:text-blue-400">
            <FontAwesomeIcon icon={faTelegram} />
          </a>
        </div>

        <p className="mt-6 text-gray-400 text-sm">
          © 2025 Your Name. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
