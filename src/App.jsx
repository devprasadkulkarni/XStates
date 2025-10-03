import React, { useEffect, useState } from "react";

const App = () => {
    const [data, setData] = useState({
        countries: [],
        states: [],
        cities: [],
        selected: {
            country: "",
            state: "",
            city: "",
        },
    });

    useEffect(() => {
        fetch("https://crio-location-selector.onrender.com/countries")
            .then((res) => res.json())
            .then((countries) => setData((prev) => ({ ...prev, countries })))
            .catch((err) => console.error("Error fetching countries", err));
    }, []);

    const handleChange = async (type, value) => {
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
                } catch (err) {
                    console.error("Error fetching states", err);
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
                } catch (err) {
                    console.error("Error fetching cities", err);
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
        <div className="text-center mt-32">
            <h1 className="text-5xl">Select Location</h1>

            <div className="flex justify-center gap-10 my-10 ">
                {/* country dropdown */}
                <select
                    className="border"
                    value={selected.country}
                    onChange={(e) => handleChange("country", e.target.value)}
                >
                    <option>Select Country</option>
                    {countries.map((country, idx) => (
                        <option key={idx}>{country}</option>
                    ))}
                </select>

                {/* state dropdown */}
                <select
                    className="border"
                    value={selected.state}
                    onChange={(e) => handleChange("state", e.target.value)}
                    disabled={!selected.country}
                >
                    <option>Select State</option>
                    {states.map((state, idx) => (
                        <option key={idx}>{state}</option>
                    ))}
                </select>

                {/* city dropdown */}
                <select
                    className="border"
                    value={selected.city}
                    onChange={(e) => handleChange("city", e.target.value)}
                    disabled={!selected.state}
                >
                    <option>Select City</option>
                    {cities.map((city, idx) => (
                        <option key={idx}>{city}</option>
                    ))}
                </select>
            </div>
            <div>
                {/* display chosen location */}
                {selected.country && selected.state && selected.city && (
                    <div className="font-bold">
                        You selected {selected.city}, {selected.state},{" "}
                        {selected.country}
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;
