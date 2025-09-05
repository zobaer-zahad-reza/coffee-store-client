import React from 'react';
import { useLoaderData } from 'react-router';

const UpdateCoffee = () => {

    const { _id,coffeName,quantity,suplier,taste,details,photo,price} = useLoaderData();

    const handleUpdateCoffee = (e) =>{
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updateCoffee = Object.fromEntries(formData.entries());

        fetch(`http://localhost:4000/coffees/${_id}`,{
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(updateCoffee)
        })
        .then(res => res.json())
        .then(data => {
            console.log(data)
        })
        console.log(updateCoffee)
    }

    return (
        <div className='p-24'>
            <div className='p-12 text-center space-y-4'>
                <h1 className="text-6xl">Update Coffee</h1>
                <p>It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>
            </div>
            <form onSubmit={handleUpdateCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                    <label className="label">Name</label>
                    <input type="text" name='coffeName' defaultValue={coffeName} className="input w-full" placeholder="Coffe name" /> 
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                    <label className="label">Quantity</label>
                    <input type="text" name='quantity' defaultValue={quantity} className="input w-full" placeholder="Quantity name" /> 
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                    <label className="label">Suplier</label>
                    <input type="text" name='suplier' defaultValue={suplier} className="input w-full" placeholder="Suplier name" /> 
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                    <label className="label">Taste</label>
                    <input type="text" name='taste' defaultValue={taste} className="input w-full" placeholder="Test name" /> 
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                    <label className="label">Price</label>
                    <input type="text" name='price' defaultValue={price} className="input w-full" placeholder="Price" /> 
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                    <label className="label">Details</label>
                    <input type="text" name='details' defaultValue={details} className="input w-full" placeholder="Details" /> 
                    </fieldset>
                </div>

                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border my-3 p-4">
                    <label className="label">Photo</label>
                    <input type="text" name='photo' defaultValue={photo} className="input w-full" placeholder="Photo url" /> 
                </fieldset>

                <input type="submit" className='btn w-full' value="Update Coffee" />

            </form>
        </div>
    );
};

export default UpdateCoffee;