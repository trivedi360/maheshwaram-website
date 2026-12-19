import Image from "next/image";
import styles from "./branded-loader.module.css";

export function BrandedLoader({
  placement,
}: {
  placement: "initial" | "route" | "navigation";
}) {
  return (
    <div className={styles[placement]} role="status" data-loading={placement}>
      <div className={styles.card}>
        <span className={styles.gate} aria-hidden="true">
          <Image
            src="/assets/logo/mp-hotel-horizontal.png"
            alt=""
            width={477}
            height={144}
            unoptimized
          />
        </span>
        <span>Loading page</span>
      </div>
    </div>
  );
}
