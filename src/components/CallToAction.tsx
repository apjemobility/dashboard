import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <div className="p-4">
      <div
        className="bg-cover bg-center flex flex-col items-stretch justify-end rounded-lg pt-[132px]"
        style={{backgroundImage: 'linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuC3vIETfJzP8Ovxf6vwF_6SQGwh4uqAcr2RgblDdtzTFjLyE9Bl3NeU7nj3IE2lz3ST5sRFOo6tJ5FPVgKFoVD4kbB2BeVgLBcND8NYYpUFV6JJxNxdjqAxQkAHvYekjKaShkRC494rAwU-vCuuNa_e58VC8zwBsGMBPn4osP_PFUXpSzSUDHWqHK9wf5Vcx0Tr003TWKnYmbAUD8oa_6yPXJEFangeURfoSOTzdqhWxRbFG_lhyZT3qibdup6gbIQsD-GQQqSYUhpY")'}}
      >
        <div className="flex w-full items-end justify-between gap-4 p-4">
          <div className="flex max-w-[440px] flex-1 flex-col gap-1">
            <p className="text-white tracking-light text-2xl font-bold leading-tight max-w-[440px]">
              Confused if your portfolio is performing right enough to meet your goals?
            </p>
            <p className="text-white text-base font-medium leading-normal">
              Avail a free session with a certified financial expert. Get a second opinion on your portfolio and much more.
            </p>
          </div>
          <button
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#1380ec] text-white text-sm font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Schedule a Call</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
