import Image from "next/image";

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <Image
        src="/product2.jpg"
        alt="Hero Image"
        width={600}
        height={400}
        className="mx-auto rounded-lg"
      />
      <p className="mt-4 text-lg">
        This is a simple Next.js 15 website built with TypeScript and Tailwind CSS.
      </p>
    </div>
  );
};

export default Home;