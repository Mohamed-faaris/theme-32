import React from "react";
import { Linkedin, Twitter, Mail, Heart } from "lucide-react";
import {
  FooterContainer,
  FooterContent,
  FooterGrid,
  BrandSection,
  BrandTitle,
  BrandDescription,
  SocialLinksContainer,
  SocialIconButton,
  FooterLinksSection,
  FooterCategoryTitle,
  FooterLinksList,
  FooterLinkItem,
  FooterLink,
  FooterDivider,
  BottomSection,
  CopyrightSection,
  CopyrightText,
  LegalLinksContainer,
  LegalLink,
} from "./styles";

const Theme32Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    "Quick Links": [
      { label: "About", href: "#about" },
      { label: "Journey", href: "#journey" },
      { label: "Leadership", href: "#leadership" },
      { label: "Speaking", href: "#speaking" },
    ],
    Resources: [
      { label: "Articles", href: "#" },
      { label: "Interviews", href: "#" },
      { label: "Media Kit", href: "#" },
      { label: "Press Releases", href: "#" },
    ],
    Connect: [
      { label: "Contact", href: "#contact" },
      { label: "Speaking Inquiries", href: "#" },
      { label: "Mentorship", href: "#" },
      { label: "Partnerships", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:contact@drvelumani.com" },
  ];

  return (
    <FooterContainer component="footer">
      <FooterContent maxWidth="lg">
        <FooterGrid container spacing={4}>
          {/* Brand Section */}
          <BrandSection item xs={12} lg={4}>
            <BrandTitle variant="h4">
              Dr. A. Velumani
            </BrandTitle>
            <BrandDescription variant="body1">
              Healthcare visionary, entrepreneur, and mentor dedicated to making
              quality healthcare accessible to all while inspiring the next
              generation of innovators.
            </BrandDescription>
            <SocialLinksContainer>
              {socialLinks.map((social, index) => (
                <SocialIconButton
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </SocialIconButton>
              ))}
            </SocialLinksContainer>
          </BrandSection>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <FooterLinksSection item xs={12} sm={6} lg={2} key={category}>
              <FooterCategoryTitle variant="h6">
                {category}
              </FooterCategoryTitle>
              <FooterLinksList component="ul">
                {links.map((link, index) => (
                  <FooterLinkItem component="li" key={index}>
                    <FooterLink href={link.href}>
                      {link.label}
                    </FooterLink>
                  </FooterLinkItem>
                ))}
              </FooterLinksList>
            </FooterLinksSection>
          ))}
        </FooterGrid>

        {/* Bottom Section */}
        <FooterDivider />
        <BottomSection>
          <CopyrightSection>
            <CopyrightText variant="body2">
              © {currentYear} Dr. Arokiaswamy Velumani. Made with
            </CopyrightText>
            <Heart size={16} sx={{ color: "red.500" }} />
            <CopyrightText variant="body2">
              for healthcare innovation.
            </CopyrightText>
          </CopyrightSection>
          <LegalLinksContainer>
            <LegalLink href="#">
              Privacy Policy
            </LegalLink>
            <LegalLink href="#">
              Terms of Service
            </LegalLink>
            <LegalLink href="#">
              Sitemap
            </LegalLink>
          </LegalLinksContainer>
        </BottomSection>
      </FooterContent>
    </FooterContainer>
  );
};

export default Theme32Footer;