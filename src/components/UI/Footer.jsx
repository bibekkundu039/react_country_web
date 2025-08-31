import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { MdPlace } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";
import footerApi from "../../api/footerApi";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const footerIcon = {
    MdPlace: <MdPlace />,
    IoCallSharp: <IoCallSharp />,
    TbMailPlus: <TbMailPlus />,
  };

  return (
    <footer>
      <div className="footer-top">
        <div className="container">
          <section className="footer-section">
            {footerApi.map((footer) => (
              <div className="footer-card" key={footer.id}>
                <div className="footer-icon">{footerIcon[footer.icon]}</div>
                <div className="footer-text">
                  <h2>{footer.title}</h2>
                  <p>{footer.details}</p>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-container">
            <div className="footer-bottom-text">
              <p>
                Copyright &copy; 2023 All Rights Reserved
                <NavLink
                  to="https://www.linkedin.com/in/bibek-kundu-7b2b8a132/"
                  target="_blank">
                  Bibek Kundu
                </NavLink>
              </p>
            </div>
            <div className="footer-menu">
              <ul>
                <li>
                  <NavLink to={"/"}>Privacy Policy</NavLink>
                </li>
                <li>
                  <NavLink to={"/"}>Terms & Conditions</NavLink>
                </li>
                <li>
                  <NavLink to={"/contact"}>Contact</NavLink>
                </li>
                <li>
                  <NavLink to={"/"}>Support</NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
