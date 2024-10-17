const CaseStudySkeleton: React.FC = () => {
  return (
    <div className="animate-slowPulse md:h-[100vh] md:mt-[70px]">
      <div className="container px-6 lg:px-8 pt-[100px] pb-[100px] text-secondary">
        <div className="flex gap-[50px] max-lg:gap-[30px] items-center max-md:flex-col">
          {/* Left Section Skeleton */}
          <div className="w-[60%] max-md:w-full">
            <div className="mb-8">
              <div className="h-10 bg-gray-300 rounded mb-5 w-[60%] max-md:w-[80%]"></div>
              <div className="h-6 bg-gray-200 rounded mb-2 w-[80%]"></div>
              <div className="h-6 bg-gray-200 rounded mb-2 w-[70%]"></div>
              <div className="h-6 bg-gray-200 rounded w-[60%]"></div>
            </div>
            <div className="h-10 w-[200px] bg-gray-300 rounded"></div>
          </div>

          {/* Right Section Skeleton */}
          <div
            className="w-[40%] md:h-auto max-md:w-full bg-neutral-100 rounded-3xl p-8 max-lg:p-6 max-md:p-8
              border shadow-[4px_4px_0px_0px_#000000] border-solid border-secondary"
          >
            {[...Array(3)].map((_, index) => (
              <div key={index} className="mb-9">
                <div className="h-6 bg-gray-300 rounded mb-2 w-[50%]"></div>
                <div className="h-8 bg-gray-300 rounded w-[80%]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudySkeleton;
