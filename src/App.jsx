import React, { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState({
    countries: [],
    states: [],
    cities: [],
    selected: { country: "", state: "", city: "" },
  });
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://crio-location-selector.onrender.com/countries")
      .then((res) => res.json())
      .then((countries) => setData((prev) => ({ ...prev, countries })))
      .catch(() => setError("Failed to fetch countries"));
  }, []);

  const handleChange = async (type, value) => {
    setError("");

    if (type === "country") {
      setData((prev) => ({
        ...prev,
        selected: { country: value, state: "", city: "" },
        states: [],
        cities: [],
      }));

      if (value) {
        try {
          const res = await fetch(
            `https://crio-location-selector.onrender.com/country=${value}/states`
          );
          const states = await res.json();
          setData((prev) => ({ ...prev, states }));
        } catch {
          setError("Failed to fetch states");
        }
      }
    }

    if (type === "state") {
      setData((prev) => ({
        ...prev,
        selected: { ...prev.selected, state: value, city: "" },
        cities: [],
      }));

      if (value) {
        try {
          const res = await fetch(
            `https://crio-location-selector.onrender.com/country=${data.selected.country}/state=${value}/cities`
          );
          const cities = await res.json();
          setData((prev) => ({ ...prev, cities }));
        } catch {
          setError("Failed to fetch cities");
        }
      }
    }

    if (type === "city") {
      setData((prev) => ({
        ...prev,
        selected: { ...prev.selected, city: value },
      }));
    }
  };

  const { countries, states, cities, selected } = data;

  return (
    <div>
      <h1>Select Location</h1>

      <div>
        {/* Country dropdown */}
        <select
          value={selected.country}
          onChange={(e) => handleChange("country", e.target.value)}
        >
          <option value="">Select Country</option>
          {countries.map((country, idx) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        {/* State dropdown */}
        <select
          value={selected.state}
          onChange={(e) => handleChange("state", e.target.value)}
          disabled={!selected.country}
        >
          <option value="">Select State</option>
          {states.map((state, idx) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        {/* City dropdown */}
        <select
          value={selected.city}
          onChange={(e) => handleChange("city", e.target.value)}
          disabled={!selected.state}
        >
          <option value="">Select City</option>
          {cities.map((city, idx) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Final selection display */}
      {selected.country && selected.state && selected.city && (
        <p>
          You selected {selected.city}, {selected.state}, {selected.country}
        </p>
      )}

      {error && <p role="alert">{error}</p>}
    </div>
  );
};

export default App;
