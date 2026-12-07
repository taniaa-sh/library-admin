
"use client";

import React from "react";

interface BackgroundWrapperProps {
  children: React.ReactNode;
}

const BackgroundWrapper: React.FC<BackgroundWrapperProps> = ({ children }) => {
  return <div className="min-h-screen">{children}</div>;
};

export default BackgroundWrapper;
