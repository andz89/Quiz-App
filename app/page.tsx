import Image from "next/image";
import Canvas from "./components/UI/Canvas";
import Swiper from "./components/UI/Swiper";
export default function Home() {
  return (
    <div>
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full text-center space-y-4 -mt-35">
          <h1 className="text-3xl text-primary font-semibold">
            Welcome to Tuki Quiz App
          </h1>

          <div className="flex w-full ">
            <div className="w-1/2 gap-2 mx-auto">
              <Swiper />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
