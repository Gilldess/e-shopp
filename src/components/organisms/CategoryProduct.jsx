import CategoryData  from "../../data/CategoryData";

const CategoryProduct = () => {
    return (
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 cursor-pointer">
            {
                CategoryData.map((category, index) => (
                    <div key={index} className="relative h-64 transform transition-transform duration-300 hover:scale-105">
                        <img src={category.img} alt="" className="w-full h-full object-cover object-top rounded-lg shadow-md" />
                        <div className="absolute top-20 left-12">
                            <p className="text-xl text-white font-bold">{category.title}</p>
                            <p className="text-white px-2 bg-gray-600 rounded-sm">View All</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default CategoryProduct;