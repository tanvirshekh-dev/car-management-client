import React, { use, useState } from "react";

const Cars = ({ userPromise }) => {
  const inititalCars = use(userPromise);
  const [cars, setCars] = useState(inititalCars);

  const handleAddUser = (e) =>{
    e.preventDefault()
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email)

    const newUser = {name, email}

    //   send data to server
    fetch('http://localhost:3000/cars', {
        method: "POST",
        headers:{
            "content-type" : "application/json"
        },
        body: JSON.stringify(newUser)
    })
    .then(res => res.json())
    .then(data => {
        console.log('data after post', data)
        const newUsers = [...cars, data]
        setCars(newUsers)
        e.target.reset();
    })

  }

  return (
    <>
    <div>
        <h2>Add a user</h2>
        <form onSubmit={handleAddUser}>
            <input type="text" name="name" className="border border-black rounded-xl mb-2 pl-2" placeholder="enter your name"/>
            <br />
            <input type="email" name="email" className="border border-black rounded-xl pl-2" placeholder="enter your email"/>
            <br />
            <input type="submit" value="submit" className="bg-black text-white font-semibold px-2 py-1 rounded-xl mt-2"/>
        </form>
    </div>
    <div>
      {cars.map((car) => (
        <ul>
          <li type="circle" key={car.id}>
            Name: {car.name}
            Email: {car.email}
          </li>
        </ul>
      ))}
    </div>
    </>
  );
};

export default Cars;
