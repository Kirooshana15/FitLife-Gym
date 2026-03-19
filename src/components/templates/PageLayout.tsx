import React from "react";
import Navbar from "../molecules/Navbar";

interface PageLayoutProps {
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => (
  <>
    <Navbar />
    <main className="page-layout">{children}</main>
  </>
);

export default PageLayout;
