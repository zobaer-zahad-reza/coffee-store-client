import React from 'react';
import { useLoaderData } from 'react-router';

const CoffeeDetails = () => {

    const {photo, coffeName, price, quantity, details} = useLoaderData();

    return (
        <div className="card card-side bg-base-200 shadow-lg p-4 border-2 mt-52">
            <figure>
                <img
                    src={photo}
                    alt="Movie" />
            </figure>
            <div className="flex w-full justify-between my-5 p-2">
                <div>
                    <h2 className="card-title">{coffeName}</h2>
                    <p>Price: {price}</p>
                    <p>Quantity: {quantity}</p>
                    <p>Details: {details}</p>
                </div>
            </div>
        </div>
    );
};

export default CoffeeDetails;