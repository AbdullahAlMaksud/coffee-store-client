import { Link, useLoaderData } from "react-router-dom"
import Navbar from "../components/Navbar"
import CoffeeCard from "../components/CoffeeCard";
import { useState } from "react";


function RootLayout() {
    const loadedCoffees = useLoaderData();
    const [coffees, setCoffees] = useState(loadedCoffees)


    return (
        <>
            <Navbar />

            <div className="w-11/12 mx-auto container mt-20">
                <h1 className="text-6xl text-purple-600 text-center">Hot hot Cold coffee: {coffees.length}</h1>

                <div className="grid md:grid-cols-2 gap-4">
                    {
                        coffees.map(coffee => <CoffeeCard key={coffee._id} coffees={coffees} setCoffees={setCoffees} coffee={coffee}></CoffeeCard>)
                    }
                </div>
            </div>



        </>
    )
}

export default RootLayout
