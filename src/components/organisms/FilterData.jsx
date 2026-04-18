import { useSelector } from "react-redux"
import Product from "./Product";
import imgNotFound from "../../assets/img/not-found.jpg"

function FilterData() {
    const {  filteredData }= useSelector((state) => state.product);
  return (
    <div className="mx-auto py-12 px-4 md:px-6 lg:px-24">
        {
            filteredData.length > 0 ?
            <>
                <h2 className="text-2xl font-bold mb-6 text-center">Product Shop</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
                    {
                        filteredData.map((product) => (
                            <Product key={product.id} product={product} />
                        ))
                    }
                </div>
            </> :
            <div className="flex flex-col justify-center">
                <img className="h-96 object-contain" src={imgNotFound} alt="not-found" />
                <h2 className="text-2xl font-bold mb-6 text-center">Not Product Found</h2>
            </div>
        }
    </div>
  )
}

export default FilterData