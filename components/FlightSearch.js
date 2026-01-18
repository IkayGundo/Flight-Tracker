"use client";

import { useState } from "react";
import { getFlight } from "@/lib/mockData";
import FlightResults from "./FlightResults";
import styles from "./FlightSearch.module.css";

export default function FlightSearch() {
    const [flightNum, setFlightNum] = useState("");
    const [flightData, setFlightData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!flightNum) return;

        setLoading(true);
        setError("");
        setFlightData(null);

        try {
            const data = await getFlight(flightNum);
            if (data) {
                setFlightData(data);
            } else {
                setError("Flight not found. Please check the flight number.");
            }
        } catch (err) {
            setError("An error occurred while fetching flight data.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.wrapper}>
            <form onSubmit={handleSearch} className={styles.form}>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Enter Flight Number (e.g., AA123)"
                    value={flightNum}
                    onChange={(e) => setFlightNum(e.target.value)}
                />
                <button type="submit" className={styles.button} disabled={loading}>
                    {loading ? "Searching..." : "Track Flight"}
                </button>
            </form>

            {error && <p className={styles.error}>{error}</p>}

            {flightData && <FlightResults flight={flightData} />}
        </div>
    );
}
