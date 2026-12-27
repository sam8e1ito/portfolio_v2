import styles from "./index.module.css";
import { Badge } from "../../Badge";
import { Button } from "../../Button";
import ExternalLink from "../../../assets/svg/external-link.svg?react";

export function HeroSection() {
    return (
        <>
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
                <div className={styles.hero__content}>
                    <p className='font-bold text-[36px] mb-17.5'>
                        Samvel Symonian
                    </p>
                    <div className='grid grid-cols-2'>
                        <div>
                            <h1 className='font-extrabold text-[84px] uppercase'>
                                Let`s build something{" "}
                                <span className='bg-accent'>meaningful</span>{" "}
                                together.
                            </h1>
                            <Badge>✦ Available for work</Badge>
                        </div>
                        <div className='relative'>
                            <img
                                src='/src/assets/tv-image.png'
                                alt=''
                                width={529}
                                className='absolute right-0 top-1/2 -translate-y-1/2'
                            />
                        </div>
                    </div>

                    <div className='flex flex-col items-end gap-2.5 mt-10'>
                        <Button className='bg-accent text-text border-2 border-border active:bg-dark-accent active:text-text'>
                            My Work
                        </Button>
                        <Button>
                            Contact Me <ExternalLink />
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
