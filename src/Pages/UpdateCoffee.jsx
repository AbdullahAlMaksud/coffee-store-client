import { useLoaderData } from "react-router-dom";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";


const UpdateCoffee = () => {
    const coffee = useLoaderData();
    const { _id, name, quantity, supplier, taste, category, details, photourl } = coffee;

    const handleUpdatedCoffee = event => {
        event.preventDefault();
        const form = event.target;
        const name = form.name.value;
        const quantity = form.quantity.value;
        const supplier = form.supplier.value;
        const taste = form.taste.value;
        const category = form.category.value;
        const details = form.details.value;
        const photourl = form.photourl.value;
        const updatedCoffee = { name, quantity, supplier, taste, category, details, photourl }
        console.log(updatedCoffee)

        //Send data to the server
        fetch(`http://localhost:5000/coffee/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedCoffee),
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.modifiedCount) {
                    Swal.fire({
                        title: "Success!",
                        text: "Coffee Updated Successfully!",
                        icon: "success"
                    });
                }
            })
    }

    return (
        <div>
            <Navbar />
            <div className="w-2/3 mx-auto bg-[#F4F3F0] p-10 rounded-sm">
                <h2 className="text-center text-5xl font-rancho text-[#374151] drop-shadow-md">Update Coffee: {name}</h2>
                <p className="w-4/5 mx-auto text-sm text-center mb-10 pt-3">It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>


                <form onSubmit={handleUpdatedCoffee} className="flex flex-col items-center w-full">
                    {/* Name & Quantity */}
                    <div className="flex flex-col lg:flex-row gap-4 w-full">
                        <div className="flex flex-col w-full">
                            <label className="font-semibold">Name</label>
                            <input type="text" name="name" defaultValue={name} id="" placeholder="Enter coffee name" className="px-4 py-2 mt-2" />
                        </div>
                        <div className="flex flex-col w-full">
                            <label className="font-semibold">Quantity</label>
                            <input type="number" name="quantity" defaultValue={quantity} id="" placeholder="Enter coffee quantity" className="px-4 py-2 mt-2" />
                        </div>
                    </div>
                    {/* Supplier & Taste */}
                    <div className="flex gap-4 mt-5 w-full flex-col lg:flex-row">
                        <div className="flex flex-col w-full">
                            <label className="font-semibold">Supplier</label>
                            <input type="text" name="supplier" defaultValue={supplier} id="" placeholder="Enter coffee supplier" className="px-4 py-2 mt-2" />
                        </div>
                        <div className="flex flex-col w-full">
                            <label className="font-semibold">Taste</label>
                            <input type="text" name="taste" defaultValue={taste} id="" placeholder="Enter coffee taste" className="px-4 py-2 mt-2" />
                        </div>
                    </div>

                    {/* Category & Details */}
                    <div className="flex gap-4 mt-5 w-full flex-col lg:flex-row">
                        <div className="flex flex-col w-full">
                            <label className="font-semibold">Category</label>
                            <input type="text" name="category" defaultValue={category} id="" placeholder="Enter coffee category" className="px-4 py-2 mt-2" />
                        </div>
                        <div className="flex flex-col w-full">
                            <label className="font-semibold">Details</label>
                            <input type="text" name="details" defaultValue={details} id="" placeholder="Enter coffee details" className="px-4 py-2 mt-2" />
                        </div>
                    </div>
                    <div className="flex gap-4 mt-5 w-full">
                        <div className="flex flex-col w-full">
                            <label className="font-semibold">Photo URL</label>
                            <input type="text" name="photourl" defaultValue={photourl} id="" placeholder="Enter Photo URL" className="px-4 py-2 mt-2 w-full" />
                        </div>
                    </div>
                    <input type="submit" value="Add Coffee" className="w-full text-[#331A15] font-rancho bg-[#D2B48C] border-2 border-[#331A15] py-1 mt-4 rounded-md font-medium hover:cursor-pointer hover:bg-[#d9ad73] active:scale-95" />
                </form>
            </div>
        </div>
    );
};

export default UpdateCoffee;