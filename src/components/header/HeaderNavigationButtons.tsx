import styled from "styled-components";
import HeaderButton from "./HeaderButton";

interface HeaderNavigationButtonsProps {
  color: string;
}

export default function HeaderNavigationButtons({
  color,
}: HeaderNavigationButtonsProps) {
  return (
    <Navigation>
      <HeaderButton message="Home" path="/" color={color} />
      <NavDot />
      <HeaderButton
        message="Peg solitaire"
        path="/peg-solitaire/"
        color={color}
      />
      <NavDot />
      {/* <HeaderButton message="Energy" path="/energy" /> */}
      <HeaderButton message="Garden" path="/garden/" color={color} />
      <NavDot />
      <HeaderButton
        message="Model railway"
        path="/model-railway/"
        color={color}
      />
      <NavDot />
      <HeaderButton message="Unknown" path="/unknown/" color={color} />
    </Navigation>
  );
}

const Navigation = styled("nav")({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "12px 24px",
});

const NavDot = styled("span")({
  width: "3px",
  height: "3px",
  borderRadius: "50%",
  backgroundColor: "inherit",
  opacity: 0.6,
  flexShrink: 0,
});
