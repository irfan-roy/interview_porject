const HeroBadge = () => {
  return (
    <div className="flex items-end space-x-4">
      <div className="flex items-end    ">
        <img src="/award.png" alt="" className="h-18" />
        <span className="text-white font-semibold">Award-Winning Agency</span>
      </div>

      <div className="flex items-end">
        <img src="/star.png" alt="" className="h-12" />
        <span className="text-white">
          Since <span className="font-bold text-2xl">2008</span>
        </span>
      </div>
    </div>
  );
};

export default HeroBadge;
