import React from "react";

const Container: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center">
      {children}
    </div>
  );
};

export default Container;
