const JoinSection = () => {
  return (
    <section className="py-12 mx-4 md:mx-12 text-white">
      <div className="min-h-screen bg-[url('/image/Join_Img.png')] bg-cover bg-center rounded-2xl">
        <div className="min-h-screen flex flex-col justify-end px-8 pb-10 md:w-7/12">
          <h2 className="md:text-6xl">Stay in the Loop</h2>
          <p className="md:text-xl !py-5 text-[#FDFAF7]">
            Be the first to know about exclusive deals, new arrivals & lifestyle
            tips.
          </p>
          <div className="flex items-center justify-between bg-white rounded-full w-[420px] mt-2">
            <input
              type="email"
              placeholder="Type your email address"
              className="md:w-8/12 p-3 rounded-l-full text-black outline-none"
            />
            <button className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80 mr-1">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinSection;
