import { FaFacebook, FaLinkedin, FaPhone, FaTwitter } from "react-icons/fa6";
import { HiLocationMarker } from "react-icons/hi";
import { MdEmail } from "react-icons/md";

export const footerLinks = [
  {
    Icon: MdEmail,
    link: "hello@littlelearners.com",
    linkType: "email",
  },
  {
    Icon: FaPhone,
    link: "+91 91813 23 2309",
    linkType: "phone",
  },
  {
    Icon: HiLocationMarker,
    link: "Somewhere in the World",
    linkType: "location",
  },
];

export const socialLinks = [
  { Icon: FaFacebook, link: "https://www.facebook.com" },
  { Icon: FaTwitter, link: "https://www.twitter.com" },
  { Icon: FaLinkedin, link: "https://www.linkedin.com" },
];
