import styles from "./index.module.css";

export function HeroSection() {
    return (
        <section id={styles.hero}>
            <svg
                className={styles.hero__background}
                viewBox='0 0 1440 1008'
                width='1440'
                height='1008'
                aria-hidden='true'
            >
                <path
                    transform='translate(-617 -79)'
                    fill='#F1F7EE'
                    fill-rule='evenodd'
                    stroke='#ADBFA7'
                    stroke-width='3'
                    d='M 1819.712 72.110
         C 2757.356 -90.137 613.573 72.110 613.573 72.110
         C 613.573 72.110 -766.966 775.610 613.573 930.292
         C 1371.809 1015.248 1378.143 796.950 1385.134 556.003
         C 1390.871 358.253 1397.052 145.246 1819.712 72.110 Z'
                />
            </svg>
        </section>
    );
}
