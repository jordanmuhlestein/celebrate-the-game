import Image from "next/image";
import { approvedConferenceSchoolLogos } from "@/lib/conferences/conferenceSchoolVisuals";
import styles from "./SchoolColorAccent.module.css";

/** Decorative identity accent; the adjacent school name remains the accessible label. */
export default function SchoolColorAccent({ schoolId }: { schoolId: string }) {
  const logo = approvedConferenceSchoolLogos[schoolId];
  return <span
    className={`${styles.mark} ${logo ? styles.markWithLogo : ""}`}
    aria-hidden="true"
  >
    {logo && <Image
      src={logo.src}
      alt=""
      width={48}
      height={48}
      className={styles.logo}
      unoptimized
    />}
  </span>;
}
