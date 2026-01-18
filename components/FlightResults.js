import styles from "./FlightResults.module.css";

export default function FlightResults({ flight }) {
    // Helper to format time
    const formatTime = (isoString) => {
        return new Date(isoString).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatDate = (isoString) => {
        return new Date(isoString).toLocaleDateString([], {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
    };

    const statusClass = flight.status.toLowerCase().replace(" ", "");

    return (
        <div className={`${styles.card} glass`}>
            <div className={styles.header}>
                <div className={styles.airline}>
                    <span className={styles.opLabel}>Operating Airline</span>
                    <span className={styles.name}>{flight.airline}</span>
                </div>
                <span className={`${styles.status} ${styles[statusClass]}`}>
                    {flight.status}
                </span>
            </div>

            <div className={styles.route}>
                <div className={styles.location}>
                    <span className={styles.code}>{flight.origin}</span>
                    <span className={styles.city}>{flight.originCity}</span>
                    <span className={styles.time}>{formatTime(flight.startTime)}</span>
                    <span className={styles.date}>{formatDate(flight.startTime)}</span>
                </div>

                <div className={styles.duration}>
                    <span className={styles.timeText}>{flight.duration}</span>
                    <div className={styles.line}>
                        <div className={styles.planeIcon}>✈</div>
                    </div>
                </div>

                <div className={styles.location} style={{ textAlign: 'right' }}>
                    <span className={styles.code}>{flight.destination}</span>
                    <span className={styles.city}>{flight.destinationCity}</span>
                    <span className={styles.time}>{formatTime(flight.endTime)}</span>
                    <span className={styles.date}>{formatDate(flight.endTime)}</span>
                </div>
            </div>

            <div className={styles.footer}>
                <div className={styles.infoItem}>
                    <span className={styles.label}>Flight</span>
                    <span className={styles.val}>{flight.flightNumber}</span>
                </div>
                <div className={styles.infoItem}>
                    <span className={styles.label}>Terminal</span>
                    <span className={styles.val}>{flight.terminal}</span>
                </div>
                <div className={styles.infoItem}>
                    <span className={styles.label}>Gate</span>
                    <span className={styles.val}>{flight.gate}</span>
                </div>
            </div>
        </div>
    );
}
