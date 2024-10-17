const MoreCaseStudySkeleton = () => {
  return (
    <section className="container text-secondary px-6 md:px-8 mb-[60px]">
      {/* Title Skeleton */}
      <div className="text-center my-7 animate-slowPulse">
        <div className="h-8 bg-neutral-100 rounded w-[40%] mx-auto"></div>
        <div className="h-4 bg-gray-200 rounded w-[60%] mx-auto mt-4"></div>
      </div>

      {/* Case Studies Grid Skeleton */}
      <div className="py-[20px] md:py-[36px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 lg:gap-20 xl:gap-10">
        {[...Array(3)].map((_, i) => (
          <div className="container  p-4" key={i}>
            <div className="border border-gray-300 shadow-lg rounded-lg p-5 w-full max-w-[400px]">
              {/* Skeleton for the image */}
              <div className="h-[580px] w-full bg-neutral-200 rounded-md mb-4 animate-slowPulse"></div>

              {/* Skeleton for the title */}
              <div className="h-6 bg-gray-300 w-[60%] mb-4  animate-slowPulse"></div>

              {/* Skeleton for the subtitle */}
              <div className="h-4 bg-gray-200 w-[80%]  mb-2 animate-slowPulse"></div>
              <div className="h-4 bg-gray-200 w-[70%]  mb-2 animate-slowPulse"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder for children (if any) */}
    </section>
  );
};

export default MoreCaseStudySkeleton;
