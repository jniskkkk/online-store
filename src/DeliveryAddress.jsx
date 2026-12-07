import { useState } from "react";
import "./DeliveryAddress.css";

function DeliveryAddress() {
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    city: "",
    fullAddress: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    alert("Delivery address saved successfully!");

    console.log("Customer Delivery Address:", address);
  };

  return (
    <div className="delivery-container">
      <h2>📍 Delivery Address</h2>
      <p>Enter your details for product delivery.</p>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={address.name}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter your phone number"
          value={address.phone}
          onChange={handleChange}
          required
        />

        <label>City</label>
        <input
          type="text"
          name="city"
          placeholder="Enter your city"
          value={address.city}
          onChange={handleChange}
          required
        />

        <label>Full Address</label>
        <textarea
          name="fullAddress"
          placeholder="House number, street, area..."
          value={address.fullAddress}
          onChange={handleChange}
          rows="4"
          required
        />

        <button type="submit">
          Save Delivery Address
        </button>
      </form>
    </div>
  );
}

export default DeliveryAddress;