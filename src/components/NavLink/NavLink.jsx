import styled from 'styled-components';

const StyledNavLink = styled.a`
  color: blue;
  text-decoration: none;
  font-weight: 100;
  transition: color 0.2s ease;

  &:hover {
    color: red;
  }
  /* Hide on mobile screens */
  @media (max-width: 600px) {
    display: none;
  }
`;

function NavLink({ href, children }) {
  return (
    <StyledNavLink href={href}>
      {children}
    </StyledNavLink>
  );
}

export default NavLink;