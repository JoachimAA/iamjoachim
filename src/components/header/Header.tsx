import styled from "styled-components";
import HeaderNavigationButtons from "./HeaderNavigationButtons";

export default function Header() {
  return (
    <Root>
      <HeaderNavigationButtons color="var(--text-inverse)" />
    </Root>
  );
}

const Root = styled("header")({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  minHeight: "70px",
  padding: "12px 32px",
  boxSizing: "border-box",
  backgroundColor: "var(--primary-color)",
  color: "var(--text-inverse)",
});
