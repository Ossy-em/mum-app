import { FaInstagram } from "react-icons/fa";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"], weight: "700" });

export default function Navbar() {
    return (
        <nav>
            <div className="flex flex-col items-starts p-4 gap-4 lg:hidden">
                <a href="/" className="">
                    Product
                </a>
                <a href="/about" className="">
                    About
                </a>
                <a href="/find-us">Find us</a>

                <h1
                    className={`${montserrat.className} text-center text-4xl text-[rgb(50,86,210)] font-bold`}
                >
                    NKECHI'S FOOD
                </h1>
                <div className="flex justify-end gap-4 ">

                    <button className={montserrat.className + "text-sm cursor-pointer px-3 font-normal text-cyan-50 bg-amber-600 rounded-2xl " }>Contact Wholesale</button>

                    <div className="flex cursor-pointer text-amber-700 ">
                        <FaInstagram className="text-2xl" />
                    </div>



                </div>
            </div>


            <div className="hidden lg:flex lg:flex-row lg:items-center gap-2 justify-between lg:gap-4 p-0 m-0  border-b border-[rgb(255,83,23)]">
                <div className="flex flex-row gap-4 font-semibold " >
                    <a href="/" className="hover:text-[rgb(255,83,23)], milano-font">
                        Product
                    </a>
                    <a href="/about" className="hover:text-[rgb(255,83,23)]">
                        About
                    </a>
                    <a href="/find-us" className="hover:text-[rgb(255,83,23)]">Find us</a>
                </div>
                <h1
                    className={`${montserrat.className} text-center text-4xl text-[rgb(50,86,210)] font-bold`}
                >
                    NKECHI'S FOOD
                </h1>
                <div className="flex justify-end items-end px-0 gap-4 ">

                    <button className="text-sm cursor-pointer bg-[rgb(255,83,23)] px-2 text-cyan-50 rounded-2xl">Contact Wholesale</button>
              
                <div className="flex cursor-pointer text-[rgb(255,83,23)] ">
                    <FaInstagram className="text-2xl" />
                </div>
                  </div>
            </div>

        </nav>
    );
}
