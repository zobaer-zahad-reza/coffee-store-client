
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {
    const { _id, coffeName, price, photo, quantity, details } = coffee;

    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:4000/coffees/${id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data)
                        Swal.fire({
                            title: "Deleted!",
                            text: "Your file has been deleted.",
                            icon: "success"
                        });
                        const remainingCoffees = coffees.filter(cof => cof._id !== id);
                        setCoffees(remainingCoffees)

                    })
            }
        });
    }

    return (
        <div className="card card-side bg-base-200 shadow-lg p-4 border-2">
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
                <div className="join join-vertical space-y-4">
                    <Link to={`/coffees/${_id}`}><button className="btn join-item">View</button></Link>
                    <Link to={`/updateCoffee/${_id}`}><button className="btn join-item">Edit</button></Link>
                    <button className="btn join-item" onClick={() => handleDelete(_id)}>Delete</button>
                </div>
            </div>
        </div>

    );
};

export default CoffeeCard;