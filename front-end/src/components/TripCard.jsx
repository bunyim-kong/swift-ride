import Image from "next/image";
import Link from "next/link";
import styles from "./TripCard.module.css";

export default function TripCard({ trip }) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <div className={styles.operator}>
          <Image
            src={trip.image}
            alt={trip.name}
            width={80}
            height={56}
            className={styles.image}/>
          <div>
            <h3 className={styles.name}>{trip.name}</h3>
            <p className={styles.via}>Via {trip.via}</p>
          </div>
        </div>
        <span className={styles.badge}>{trip.seatsLeft} seats left</span>
      </div>

      <div className={styles.bottom}>
        <div>
          <p className={styles.label}>Departure</p>
          <p className={styles.time}>{trip.departure}</p>
          <p className={styles.place}>{trip.from}</p>
        </div>

        <div className={styles.route}>
          <div className={styles.line}/>
          <span className={styles.badge}>{trip.duration}</span>
          <div className={styles.line}/>
        </div>

        <div className={styles.right}>
          <p className={styles.label}>Arrival</p>
          <p className={styles.time}>{trip.arrival}</p>
          <p className={styles.place}>{trip.to}</p>
        </div>

        <div className={styles.right}>
          <p className={styles.price}>USD {trip.price.toFixed(2)}</p>
          <Link href={`/booking/${trip.id}`} className={styles.button}>
            Book now →
          </Link>
        </div>
      </div>
    </article>
  );
}