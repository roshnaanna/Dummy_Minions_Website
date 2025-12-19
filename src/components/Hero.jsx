import minions from "../assets/minions.png";

function Hero() {
  return (
    <section className="relative">
      <img
        src={minions}
        alt="Minions banner"
        className="w-full h-[500px] object-cover grayscale"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <div className="bg-yellow-400 rounded-full w-32 h-32 flex items-center justify-center mb-4 transform transition duration-300 hover:scale-105">
          <span className="text-white font-bold tracking-widest">MINI</span>
        </div>
        <h1 className="text-5xl font-bold text-white drop-shadow-lg transform transition duration-300 hover:scale-105">
          Minions's
        </h1>
        <p className="mt-2 text-white font-semibold tracking-wide transform transition duration-300 hover:scale-105">
          Minions Are Really Stupid
        </p>
      </div>
    </section>
  );
}

export default Hero;