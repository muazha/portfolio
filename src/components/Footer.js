import "../styles/Footer.css";
import GitHubIcon from "../assets/icon/github_dark.svg";
import EmailIcon from "../assets/icon/gmail.svg";
import WhatsAppIcon from "../assets/icon/whatsapp-icon.svg";
export default function Footer() {
    return (
        <div className="Footer-container" id="contact">
            <div className="Footer-flex-container">
                <div className="Footer-info">
                    <h3>Contact me</h3>
                    <p>Email: <a href="mailto:muazo636@gmail.com">muazo636@gmail.com</a></p>
                    <p>Phone: <a href="tel:+905373300599">+905373300599</a></p>
                </div>
                <div className="Footer-social-icons">
                    <a href="https://github.com/muazha" target="_blank" rel="noopener noreferrer" title="GitHub">
                        <img src={GitHubIcon} alt="GitHub" className="icon-img" />
                        <p>GitHub</p>
                    </a>

                    <a href="mailto:muazo636@gmail.com" target="_blank" rel="noopener noreferrer" title="Email">
                        <img src={EmailIcon} alt="Email" className="icon-img" />
                        <p>Email</p>
                    </a>

                    <a href="https://wa.me/905373300599?text=Hello%20Moaz,%20I%20saw%20your%20portfolio%20and%20want%20to%20connect!" target="_blank" rel="noopener noreferrer" title="WhatsApp">
                        <img src={WhatsAppIcon} alt="WhatsApp" className="icon-img" />
                        <p>WhatsApp</p>
                    </a>
                </div>
            </div>

            <div className="Footer-credits">
                <p>&copy; {new Date().getFullYear()} Moaz. All rights reserved.</p>
            </div>
        </div>
    )
}