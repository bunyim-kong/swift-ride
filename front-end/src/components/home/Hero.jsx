export default function Hero() {
  return (
    <section className="relative flex h-[440px] items-center overflow-hidden rounded-[24px] bg-[linear-gradient(90deg,rgba(5,37,27,0.96),rgba(7,45,31,0.72)_43%,rgba(8,32,25,0.05)),url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=2000&q=90')] bg-cover bg-center [background-position:53%_center] max-[800px]:h-[390px] max-[560px]:h-[360px] max-[560px]:[background-position:58%_center]"
    >
      <div className="relative z-10 pl-[55px] text-white max-[800px]:pl-7 max-[560px]:px-6">
        <span className="inline-block rounded-full bg-[rgba(209,239,137,0.16)] px-3 py-[7px] text-[10px] font-extrabold tracking-[1.2px] text-[#d7f18c]">
          ● CAMBODIA INTERCITY SHUTTLES
        </span>

        <h1 className="my-5 text-[clamp(48px,7vw,82px)] font-extrabold leading-[0.98] tracking-[-4px] max-[800px]:text-[58px] max-[560px]:text-[51px] max-[560px]:tracking-[-2.8px]">
          Cambodia
          <br />
          is calling.
        </h1>

        <p className="text-[14px] leading-[1.7] text-[#e0e7dc] max-[560px]:text-[12px]">
          From the capital to ancient temples and the southern coast.
          <br className="max-[560px]:hidden" />
          Find your departure and choose your seat.
        </p>
      </div>

      <div className="absolute bottom-[70px] right-10 rounded-full bg-[rgba(12,55,40,0.82)] px-3 py-2 text-[10px] text-[#e5f4c9] max-[560px]:hidden">
        ◉ Cambodian countryside
      </div>
    </section>
  );
}