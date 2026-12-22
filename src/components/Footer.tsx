import styled from "styled-components";
import { FaGithub as GithubIcon } from "react-icons/fa";
import { MdEmail as EmailIcon } from "react-icons/md";

export default function Footer() {
  return (
    <Root>
      <FooterContent>
        <Navigation>
          <FooterLink href="/projects">Projects</FooterLink>
          <FooterLink href="/garden">Garden</FooterLink>
          <FooterLink href="/model-railway">Model Railway</FooterLink>
        </Navigation>

        <SocialLinks>
          <IconLink
            href="https://github.com/JoachimAA/iamjoachim"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon />
          </IconLink>

          <IconLink
            href="mailto:joachimarthey@hotmail.co.uk"
            aria-label="Email"
          >
            <EmailIcon />
          </IconLink>
        </SocialLinks>
      </FooterContent>

      <BottomBar>
        <Copyright>© {new Date().getFullYear()} Joachim Arthey</Copyright>
        <Credit>Made in my spare time.</Credit>
      </BottomBar>
    </Root>
  );
}

const Root = styled("footer")({
  backgroundColor: "var(--primary-color)",
  color: "var(--text-inverse)",
  width: "100%",
  padding: "20px 32px",
});

const FooterContent = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "16px",
  paddingBottom: "16px",
});

const Navigation = styled("nav")({
  display: "flex",
  flexWrap: "wrap",
  gap: "12px 24px",
});

const SocialLinks = styled("div")({
  display: "flex",
  gap: "24px",
});

const FooterLink = styled("a")({
  color: "inherit",
  textDecoration: "none",
  fontSize: "14px",

  "&:hover": {
    textDecoration: "underline",
  },
});

const BottomBar = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "8px 16px",
  borderTop: "1px solid",
  paddingTop: "12px",
  fontSize: "12px",
});

const IconLink = styled("a")({
  color: "inherit",
  fontSize: "24px",
  display: "flex",
  alignItems: "center",

  "& svg": {
    display: "block",
  },
});

const Copyright = styled("span")({});
const Credit = styled("span")({});
