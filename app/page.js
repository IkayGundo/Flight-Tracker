import styles from "./page.module.css";
import FlightSearch from "@/components/FlightSearch";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>AeroTrack</h1>
        <p className={styles.subtitle}>Track your flight in real-time</p>
        <FlightSearch />
      </div>
    </main>
  );
}
