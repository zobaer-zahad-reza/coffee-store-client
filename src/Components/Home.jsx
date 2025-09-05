import { useLoaderData } from 'react-router';
import CoffeeCard from './CoffeeCard';
import { useState } from 'react';

const Home = () => {

    const initialCoffees = useLoaderData();
    const [coffees, setCoffees] = useState(initialCoffees)

    console.log(coffees)

    return (
        <div>
            <div className='text-center mt-28'>
                <h3 className='font-bold'>---Slip & Savor---</h3>
                <h1 className='font-extrabold text-4xl text-[#331A15]'>Our Popular Products</h1>
            </div>

                            
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mt-16'>
                    {
                        coffees.map(coffee => <CoffeeCard 
                            key={coffee._id} 
                            coffee={coffee}
                            coffees = {coffees}
                            setCoffees = {setCoffees}
                            ></CoffeeCard>)
                    }
                </div>
        </div>
    );
};

export default Home;