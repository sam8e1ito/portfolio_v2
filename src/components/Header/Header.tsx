import styles from "./index.module.css";

export function Header() {
    return (
        <nav className='flex flex-row font-bold text-[36px] uppercase gap-10 py-5 px-10 border-2 border-border w-152 absolute right-0 z-100 bg-bg mx-10 my-5 '>
            <a href='#stack' className={styles.link}>
                Stack
            </a>
            <a href='#work' className={styles.link}>
                Work
            </a>
            <a href='#contact-me' className={styles.link}>
                Contact
            </a>
        </nav>
    );
}
