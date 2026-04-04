import { Category } from "../../data/Category"
import HeroImg from "../../assets/img/img1.jpg"

const Hero = () => {
    return (
        <div className="mx-auto py-4 flex flex-col md:flex-row space-x-2">
                <div className="w-full md:w-3/12">
                    <h1 className="bg-red-600 text-white text-xs font-bold px-2 py-2.5">Shop By Category</h1>
                    <ul className="space-y-4 bg-gray-100 p-3 border">
                        {
                            Category.map((item)=> (
                                <div key={item} className="flex items-center text-sm font-medium">
                                    <div className="w-2 h-2 border border-red-500 rounded-full mr-2"></div>
                                    <li>{item}</li>
                                </div>
                            ))
                        }
                    </ul>
                </div>
                <div className="w-full md:w-9/12 mt-8 md:mt-0 h-96 relative">
                    <div className="absolute inset-0 z-0 bg-black/30"></div>
                    <img src={HeroImg} alt="shooping" className="w-full h-full object-cover" />
                    <div className="absolute z-10 top-16 left-8">
                        <p className="text-gray-200 mb-4">Code With YouSaf</p>
                        <h2 className="text-3xl font-bold text-white">Wellcome To E-Shope</h2>
                        <p className="text-xl p-4 mt-2.5 font-bold text-gray-200">Million+ Products</p>
                        <button className="bg-red-600 px-8 py-1.5 text-white mt-4 hover:bg-red-700 transform transition-transform duration-300 hover:scale-105">Shop Now</button>
                    </div>
                </div>
        </div>
    )
}

export default Hero