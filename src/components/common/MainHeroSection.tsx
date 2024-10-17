import React from "react";

interface MainHeroSectionProps {
  children: React.ReactNode;
  className?: string;
}

const MainHeroSection: React.FC<MainHeroSectionProps> = ({
  children,
  className,
}) => {
  return (
    <section className={`relative mb-[60px] md:mb-[100px]`}>
      <div
        className="lg:flex-row justify-between
        container text-secondary flex flex-col items-center pt-20 md:pt-40 px-6 lg:px-8"
      >
        {children}
      </div>
    </section>
  );
};

export default MainHeroSection;
